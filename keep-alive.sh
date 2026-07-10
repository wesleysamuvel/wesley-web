#!/bin/bash
while true; do
  npx next start --port 3000
  echo "Server died, restarting in 2s..."
  sleep 2
done
