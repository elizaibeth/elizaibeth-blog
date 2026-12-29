#!/bin/sh
# Preview the site with the chat working. `hugo server` cannot run the chat
# function, so this builds the site and serves it with Cloudflare's local
# server. The settings come from .dev.vars, which is never committed.
set -eu
cd "$(dirname "$0")/.."
if ! grep -q '^CHAT_API_KEY=.\+' .dev.vars 2>/dev/null; then
  echo "Put the chat API key after CHAT_API_KEY= in .dev.vars, then run this again."
  exit 1
fi
hugo
npx --yes wrangler@3 pages dev public --port 8788
