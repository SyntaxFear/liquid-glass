#!/bin/bash
# lane.sh <tree> <ph:slow:mode[:dev]> …
cd /home/user/liquid-glass/.work/tools; t=$1; shift
for x in "$@"; do IFS=: read p s m d <<< "$x"; f=../out/c6/$t$d.$([ $p = 1 ] && echo p || echo d)$s-$m.log; if [ -n "$d" ]; then export DEV=1; else unset DEV; fi; PH=$p SLOW=$s MODE=$m timeout 2700 node scroller.cjs $t > $f 2>&1; echo "$f $(grep -c ^PASS $f) pass"; grep ^FAIL $f | cut -c1-300; done
