#!/usr/bin/env bash
# Starts the OpenCode server for the phone app (port 4096). Log: ~/opencode-server.log
LOG="$HOME/opencode-server.log"
if [ "${#OPENCODE_SERVER_PASSWORD}" -lt 16 ]; then
  echo "Not started: add a Codespaces secret OPENCODE_SERVER_PASSWORD (16+ characters), then rebuild or restart." | tee "$LOG"
  exit 0
fi
export OPENCODE_PASSWORD="$OPENCODE_SERVER_PASSWORD"
export GOOGLE_GENERATIVE_AI_API_KEY="${GOOGLE_GENERATIVE_AI_API_KEY:-$GEMINI_API_KEY}"
if ! curl -s -o /dev/null http://127.0.0.1:4096; then
  setsid nohup opencode serve --hostname 0.0.0.0 --port 4096 >"$LOG" 2>&1 &
  sleep 5
fi
echo "Server address: https://${CODESPACE_NAME}-4096.app.github.dev"
