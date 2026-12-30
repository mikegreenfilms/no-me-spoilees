#!/bin/sh
cd "$(dirname "$0")"; command -v node >/dev/null || { echo "Falta Node.js: https://nodejs.org"; read x; exit 1; }
[ -d node_modules ] || npm install --omit=dev
(sleep 1; open http://localhost:3000 2>/dev/null || xdg-open http://localhost:3000) & node server.js
