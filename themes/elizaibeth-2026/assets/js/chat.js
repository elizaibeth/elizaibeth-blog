// The chat window. It talks to /api/chat on this site, which forwards each turn
// to the chat service. The API key lives there, never in this file.
(function () {
  'use strict';

  const API_URL = '/api/chat';
  const STORE_KEY = 'chat';
  const MAX_SAVED_MESSAGES = 60;
  const UNAVAILABLE = 'Sorry, the chat is not working right now. Please try again later.';

  const script = document.currentScript;
  const botName = (script && script.dataset.botName) || 'Robot';
  const greeting = (script && script.dataset.greeting) || 'Hello.';

  const dialog = document.getElementById('chat-dialog');
  const log = document.getElementById('chat-log');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const launchers = document.querySelectorAll('[data-open-chat]');
  const resetButton = document.querySelector('[data-chat-reset]');

  // Older browsers without <dialog> get no chat, and the button stays hidden.
  if (!dialog || typeof dialog.showModal !== 'function') return;

  // The server keeps no conversation. The state comes back with each reply and
  // is sent with the next message. It is saved for this tab only, so the
  // conversation survives a move to another post.
  let state = null;
  let conversationId = '';
  let messages = [];
  let busy = false;
  let warmed = false;

  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  // A random (version 4) UUID. It names one conversation in the chat service's
  // log. It says nothing about the visitor.
  function newConversationId() {
    if (window.crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, function (byte) { return byte.toString(16).padStart(2, '0'); }).join('');
    return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
  }

  function save() {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ conversationId: conversationId, state: state, messages: messages.slice(-MAX_SAVED_MESSAGES) }));
    } catch (error) { /* private browsing, or storage is full */ }
  }

  function restore() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY));
      if (saved && Array.isArray(saved.messages)) {
        state = saved.state || null;
        if (typeof saved.conversationId === 'string' && UUID.test(saved.conversationId)) conversationId = saved.conversationId;
        messages = saved.messages.filter(function (message) {
          return message && typeof message.text === 'string' && (message.who === 'bot' || message.who === 'you');
        });
      }
    } catch (error) { /* nothing saved */ }
  }

  function scrollToEnd() {
    log.scrollTop = log.scrollHeight;
  }

  // On a phone, focus opens the keyboard, which hides half the conversation.
  // So only a visitor with a mouse gets the cursor put in the box for them.
  const touch = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  function focusInput() {
    if (!touch) input.focus();
  }

  // On a phone the window fills the screen. The on-screen keyboard covers the
  // bottom of the page without making the page shorter, so the window is sized
  // to the part of the screen that is still visible. The message box then sits
  // just above the keyboard. The CSS uses these two values on small screens only.
  const view = window.visualViewport;
  function fitToScreen() {
    if (!view || view.scale > 1.01) return; // leave it alone while pinch-zoomed
    dialog.style.setProperty('--chat-top', view.offsetTop + 'px');
    dialog.style.setProperty('--chat-height', view.height + 'px');
  }
  function fitAndScroll() {
    fitToScreen();
    scrollToEnd();
  }

  // Replies are plain text. Web addresses become links. Nothing from a reply is
  // ever inserted as HTML.
  function fillText(element, text) {
    element.textContent = '';
    const pattern = /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>"')\]]+)/g;
    let last = 0;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      element.append(text.slice(last, match.index));
      const link = document.createElement('a');
      link.href = match[2] || match[3];
      link.textContent = match[1] || match[3];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      element.append(link);
      last = pattern.lastIndex;
    }
    element.append(text.slice(last));
  }

  function addRow(who, text) {
    const row = document.createElement('div');
    row.className = 'chat-message chat-message--' + who;
    const label = document.createElement('span');
    label.className = 'chat-who';
    label.textContent = who === 'bot' ? botName : 'You';
    const body = document.createElement('p');
    if (text !== undefined) fillText(body, text);
    row.append(label, body);
    log.append(row);
    scrollToEnd();
    return body;
  }

  function addMessage(who, text) {
    addRow(who, text);
    messages.push({ who: who, text: text });
    save();
  }

  function clearReplies() {
    log.querySelectorAll('.chat-replies').forEach(function (old) { old.remove(); });
  }

  // Quick replies: the bot can offer answers to pick. They go when one is used.
  function addReplies(rich) {
    const replies = (Array.isArray(rich) ? rich : []).filter(function (item) {
      return item && item.type === 'reply' && typeof item.text === 'string' && item.text;
    });
    if (!replies.length) return;
    const list = document.createElement('div');
    list.className = 'chat-replies';
    replies.slice(0, 6).forEach(function (item) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.text;
      button.addEventListener('click', function () {
        send(typeof item.postback === 'string' && item.postback ? item.postback : item.text, item.text);
      });
      list.append(button);
    });
    log.append(list);
    scrollToEnd();
  }

  function setBusy(value) {
    busy = value;
    form.querySelector('button').disabled = value;
  }

  // text goes to the bot. shown is what the visitor sees, when it differs.
  function send(text, shown) {
    text = text.trim();
    if (!text || busy) return;
    setBusy(true);
    clearReplies();
    addMessage('you', shown || text);

    const body = addRow('bot');
    body.className = 'is-thinking';
    body.setAttribute('aria-label', botName + ' is thinking');
    body.innerHTML = '<i></i><i></i><i></i>';

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input: text, state: state, conversation_id: conversationId }),
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        state = data.state || null;
        const reply = data.response || '…';
        body.className = '';
        body.removeAttribute('aria-label');
        fillText(body, reply);
        messages.push({ who: 'bot', text: reply });
        save();
        addReplies(data.rich);
      })
      .catch(function () {
        // Not saved, so a failed turn does not come back after a page change.
        body.className = '';
        body.removeAttribute('aria-label');
        body.textContent = UNAVAILABLE;
      })
      .finally(function () {
        setBusy(false);
        scrollToEnd();
        focusInput();
      });
  }

  // Ask the server to load the bot once per page, so the first reply is quicker.
  function warm() {
    if (warmed) return;
    warmed = true;
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ warm: true }),
    }).catch(function () {});
  }

  function openChat() {
    warm();
    if (!log.children.length) {
      if (messages.length) {
        messages.forEach(function (message) { addRow(message.who, message.text); });
      } else {
        addMessage('bot', greeting);
      }
    }
    dialog.showModal();
    // Stops the page behind from scrolling on a phone (see the CSS).
    document.documentElement.classList.add('chat-open');
    if (view) {
      fitToScreen();
      view.addEventListener('resize', fitAndScroll);
      view.addEventListener('scroll', fitToScreen);
    }
    scrollToEnd();
    focusInput();
  }

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('chat-open');
    if (view) {
      view.removeEventListener('resize', fitAndScroll);
      view.removeEventListener('scroll', fitToScreen);
    }
  });

  // A conversation carried over from another page keeps its id. Otherwise this
  // page load starts a new one.
  restore();
  if (!conversationId) {
    conversationId = newConversationId();
    save();
  }

  launchers.forEach(function (launcher) {
    launcher.hidden = false;
    launcher.addEventListener('click', function (event) {
      event.preventDefault();
      openChat();
    });
  });

  // A click on the backdrop closes the window.
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  if (resetButton) {
    resetButton.addEventListener('click', function () {
      if (busy) return;
      state = null;
      conversationId = newConversationId();
      messages = [];
      log.textContent = '';
      addMessage('bot', greeting);
      focusInput();
    });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const text = input.value;
    if (!text.trim() || busy) return;
    input.value = '';
    // Keeps the keyboard up on a phone, ready for the next message.
    input.focus();
    send(text);
  });
})();
