#!/bin/bash

# Monitor Git Push Processes in Real-Time

clear
echo "╔════════════════════════════════════════════╗"
echo "║    Git Push Process Monitor                ║"
echo "║    Press Ctrl+C to stop                    ║"
echo "╚════════════════════════════════════════════╝"
echo ""

while true; do
  clear
  echo "╔════════════════════════════════════════════╗"
  echo "║    Git Push Process Monitor                ║"
  echo "║    Timestamp: $(date '+%Y-%m-%d %H:%M:%S')              ║"
  echo "╚════════════════════════════════════════════╝"
  echo ""
  
  # Count active pushes
  PUSH_COUNT=$(ps aux | grep -i "git push" | grep -v grep | wc -l)
  echo "📊 Active Git Push Processes: $PUSH_COUNT"
  echo ""
  
  # Show details
  if [ $PUSH_COUNT -gt 0 ]; then
    echo "🔄 Running Pushes:"
    ps aux | grep -i "git push" | grep -v grep | awk '{print "   PID: " $2 " | CPU: " $3 "% | MEM: " $4 "%"}'
  else
    echo "✅ No active git push processes"
  fi
  
  echo ""
  echo "📝 Recent Git Operations:"
  git reflog --oneline | head -3 | awk '{print "   " $0}'
  
  echo ""
  echo "Refreshing in 2 seconds... (Ctrl+C to exit)"
  sleep 2
done
