#!/bin/bash
# ./run.sh [build] <app>
[ -n "$DEV" ] || export PROD=1
cd /home/user/liquid-glass; if [ "$1" = build ]; then shift; WAIT=12000 timeout 98 node .work/out/hunt/r56-5/runner.cjs build "$@" 2>&1 | tail -5; else WAIT=${WAIT:-12000} timeout 98 node .work/out/hunt/r56-5/runner.cjs run "$@" 2>&1 | cut -c1-1000 | grep -v "38;5\|    at \|PLUGIN\|waiting for a free"; fi
