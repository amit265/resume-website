#!/usr/bin/env bash

# Setup crontab reminders for Amit's 30-Day Interview Prep Sprint
# Runs notify-send popups on Linux desktop at key daily milestones.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NOTIFY_RUNNER="$SCRIPT_DIR/notify-runner.sh"

cat << 'EOF' > "$NOTIFY_RUNNER"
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
EOF

chmod +x "$NOTIFY_RUNNER"

# Export existing crontab
crontab -l 2>/dev/null | grep -v "notify-runner.sh" > /tmp/amit_cron.tmp

# Add the 4 daily reminders (Mon-Sat)
cat << EOF >> /tmp/amit_cron.tmp
# --- Amit 30-Day Interview Prep Sprint ---
0 9 * * 1-6 $NOTIFY_RUNNER morning >/dev/null 2>&1
30 13 * * 1-6 $NOTIFY_RUNNER afternoon >/dev/null 2>&1
0 16 * * 1-6 $NOTIFY_RUNNER outbound >/dev/null 2>&1
30 17 * * 1-6 $NOTIFY_RUNNER evening >/dev/null 2>&1
# ----------------------------------------
EOF

crontab /tmp/amit_cron.tmp
rm -f /tmp/amit_cron.tmp

echo "✅ Desktop accountability cron jobs installed successfully!"
echo "Active reminders scheduled at 9:00 AM, 1:30 PM, 4:00 PM, and 5:30 PM (Mon-Sat)."
# Test notification now
"$NOTIFY_RUNNER" morning
