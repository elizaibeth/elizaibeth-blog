// Cloudflare Pages Function: POST /api/chat
//
// The chat window on the blog calls this address. This function adds the API
// key and forwards the turn to the Program OGo chat service, so the key and the
// service address never appear in the page.
//
// Settings, in the Cloudflare Pages project (Settings > Variables and Secrets):
//   CHAT_API_URL  the chat service address, ending in /api/chat
//   CHAT_API_KEY  the client's API key (add it as a secret)
//   CHAT_BOT_ID   the bot to talk to, for example ogo

const MAX_INPUT_CHARS = 500;
const MAX_BODY_BYTES = 32 * 1024; // input plus the conversation state
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CHAT_TIMEOUT_MS = 10000;
const WARM_TIMEOUT_MS = 25000; // the first load of a bot can be slow

// What the chat service is told about the visitor. The blog has no accounts,
// so every visitor is a guest. It is set here, not in the page, so a visitor
// cannot change it.
const CLIENT_META = { user_type: 'guest' };

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

// Only pages on this site may use the chat. A browser always sends Origin with
// a POST from a script, so a missing or foreign Origin is not our chat window.
function sameOrigin(request) {
  const origin = request.headers.get('Origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch (error) {
    return false;
  }
}

// Turns .../api/chat into .../api/bot/<bot_id>/load on the same service.
function loadUrl(chatUrl, botId) {
  const suffix = '/api/chat';
  if (!chatUrl.endsWith(suffix)) return '';
  return chatUrl.slice(0, -suffix.length) + '/api/bot/' + encodeURIComponent(botId) + '/load';
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const upstream = (env.CHAT_API_URL || '').trim();
  const apiKey = (env.CHAT_API_KEY || '').trim();
  const botId = (env.CHAT_BOT_ID || '').trim();

  if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
  if (!upstream || !apiKey || !botId) {
    console.log('chat_error not_configured');
    return json({ error: 'Chat is not configured.' }, 503);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: 'Request is too large.' }, 413);

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch (error) {
    return json({ error: 'Request body must be JSON.' }, 400);
  }
  if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
    return json({ error: 'Request body must be a JSON object.' }, 400);
  }

  const headers = { 'x-api-key': apiKey };

  // The chat window sends {"warm": true} when it opens, so the bot is loaded
  // before the first message. A failure here is not shown to the visitor.
  if (payload.warm === true) {
    const url = loadUrl(upstream, botId);
    if (!url) return json({ status: 'skipped' });
    try {
      const response = await fetch(url, { method: 'POST', headers, signal: AbortSignal.timeout(WARM_TIMEOUT_MS) });
      return json({ status: response.ok ? 'ready' : 'unavailable' }, response.ok ? 200 : 502);
    } catch (error) {
      return json({ status: 'unavailable' }, 502);
    }
  }

  const input = typeof payload.input === 'string' ? payload.input.trim() : '';
  if (!input) return json({ error: 'input is required.' }, 400);
  if (Array.from(input).length > MAX_INPUT_CHARS) {
    return json({ error: 'input must be ' + MAX_INPUT_CHARS + ' characters or fewer.' }, 400);
  }

  const state = payload.state === undefined ? null : payload.state;
  if (state !== null && (typeof state !== 'object' || Array.isArray(state))) {
    return json({ error: 'state must be an object.' }, 400);
  }

  // The chat window makes the id: one UUID for each conversation. The chat
  // service uses it to keep the turns of a conversation together in its log.
  const conversationId = payload.conversation_id;
  if (typeof conversationId !== 'string' || !UUID.test(conversationId)) {
    return json({ error: 'conversation_id must be a UUID.' }, 400);
  }

  let response;
  try {
    response = await fetch(upstream, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
      body: JSON.stringify({
        bot_id: botId,
        input,
        state,
        conversation_id: conversationId,
        client_meta: CLIENT_META,
      }),
      signal: AbortSignal.timeout(CHAT_TIMEOUT_MS),
    });
  } catch (error) {
    // Log the error type only. The message can include the service address.
    console.log('chat_error upstream_unreachable ' + (error && error.name));
    return json({ error: 'Chat service unavailable.', reason: 'unreachable_' + (error && error.name) }, 502);
  }

  if (!response.ok) {
    console.log('chat_error upstream_http_error ' + response.status);
    // The status code says what went wrong (401: key, 403: bot not allowed) and reveals nothing secret.
    return json({ error: 'Chat service unavailable.', reason: 'upstream_' + response.status }, 502);
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    console.log('chat_error upstream_invalid_json');
    return json({ error: 'Chat service unavailable.' }, 502);
  }

  // Return only the reply and the state. The debug trace stays on the server.
  return json({
    response: typeof data.response === 'string' ? data.response : '',
    rich: Array.isArray(data.rich) ? data.rich : [],
    state: data.state === undefined ? null : data.state,
  });
}
