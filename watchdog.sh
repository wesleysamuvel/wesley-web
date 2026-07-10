#!/bin/bash
cd /home/z/my-project
while true; do
  npx next dev --port 3000 --turbopack 2>/tmp/next-dev.log &
  PID=$!
  # Monitor the process
  while kill -0 $PID 2>/dev/null; do
    sleep 1
    # Health check
    if curl -s -o /dev/null -w "%{http_code}" --max-time 2 http://127.0.0.1:3000 2>/dev/null | grep -q "200"; then
      : # healthy
    fi
  done
  echo "Process $PID died, restarting immediately..."
  kill -9 $PID 2>/dev/null
  sleep 0.5
done
