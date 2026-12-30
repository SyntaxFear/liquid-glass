#!/bin/bash
# waits (outside the time limit) until a slot is free and nobody is before us, then runs: go.sh <slugs>
cd /home/user/liquid-glass; H=.work/out/hunt/r34-2
busy() { n=0; for f in .work/out/.slots/*; do [ -e "$f" ] && kill -0 "$(cat $f)" 2>/dev/null && n=$((n+1)); done; for f in .work/out/.line/*; do [ -e "$f" ] && kill -0 "${f##*-}" 2>/dev/null && ! grep -qx "${f##*-}" .work/out/.slots/* 2>/dev/null && return 0; done; [ $n -ge 5 ]; }
for i in $(seq 120); do busy || break; sleep 2; done
DIR=${D:-$H} timeout 110 node .work/tools/scenes.cjs main "$@"
