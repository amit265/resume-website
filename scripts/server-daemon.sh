#!/usr/bin/env bash
# Ensures resume-website is running on port 3050

DIR="/media/amit/Other1/webdevelopment/github/resume-website"
PORT=3050
PIDFILE="/tmp/resume-website-3050.pid"
LOGFILE="/tmp/resume-website-3050.log"

export PATH="/home/amit/.nvm/versions/node/v22.5.1/bin:$PATH"

cd "$DIR" || exit 1

# Check if already listening on port 3050
if ss -tulpn | grep -q ":$PORT "; then
  echo "Server is already running on port $PORT"
  exit 0
fi

echo "Starting Next.js server on port $PORT..."
nohup npx next dev -p $PORT >> "$LOGFILE" 2>&1 &
echo $! > "$PIDFILE"
echo "Server started with PID $(cat "$PIDFILE") on port $PORT. Logs at $LOGFILE"
