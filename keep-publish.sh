#!/bin/bash
cd /home/z/my-project
while true; do
  node .next/standalone/server.js -H 0.0.0.0 -p 3000 2>/dev/null
  sleep 0.3
done
