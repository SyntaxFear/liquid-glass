cd "$(dirname "$0")"; touch PAUSE; while pgrep -f "^node walk.cjs" >/dev/null; do sleep 1; done; "$@"; rm PAUSE
