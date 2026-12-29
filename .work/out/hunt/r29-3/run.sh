#!/bin/bash
# run.sh <name>  (ONLY=…, FRAMES=…, PATCH=…, T=main)
cd /home/user/liquid-glass; DIR=.work/out/hunt/r29-3 timeout ${LIMIT:-110} node .work/tools/scenes.cjs ${T:-main} "$1" 2>&1 | grep -v 'free slot' | cut -c1-600 | sed "s,\x1b\[[0-9;]*m,,g" | grep -vE "^ +at |^ +│|errors:" | tail -${TAIL:-90}
