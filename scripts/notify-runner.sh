#!/usr/bin/env bash
# Wrapper to ensure display environment variables are set for cron
export DISPLAY="${DISPLAY:-:0}"
export DBUS_SESSION_BUS_ADDRESS="${DBUS_SESSION_BUS_ADDRESS:-unix:path=/run/user/$(id -u)/bus}"

MESSAGE_TYPE="$1"

case "$MESSAGE_TYPE" in
  morning)
    /usr/bin/notify-send -u critical -a "Mission Control" "🎯 9:00 AM Prep Sprint" "Time to start JS Core & DSA Problem Solving! Open http://localhost:3000/prep"
    ;;
  afternoon)
    /usr/bin/notify-send -u critical -a "Mission Control" "🚀 1:30 PM Machine Coding" "Build today's React Native component! Focus for 2.5 hours."
    ;;
  outbound)
    /usr/bin/notify-send -u critical -a "Mission Control" "💼 4:00 PM Job Outbound" "Send your 15 applications + 5 founder DMs right now! No excuses."
    ;;
  evening)
    /usr/bin/notify-send -u normal -a "Mission Control" "✅ 5:30 PM Daily Wrap-up" "Log today's progress on http://localhost:3000/prep! Great job today."
    ;;
esac
