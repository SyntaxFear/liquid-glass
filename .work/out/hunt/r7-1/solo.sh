cd /home/user/liquid-glass/.work/out/hunt/r7-1; touch pause; while [ -f busy ]; do sleep 1; done; "$@"; rm -f pause
