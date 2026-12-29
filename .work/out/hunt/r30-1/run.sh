#!/bin/bash
# run.sh <file>; env passes on
cd /home/user/liquid-glass; DIR=.work/out/hunt/r30-1 flock .work/out/hunt/r30-1/lock timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} $1 2>&1 | cat | sed "s,\x1b\[[0-9;]*m,,g" | grep -vE "^ +at |^ +│" | cut -c1-${C:-900} | tail -${L:-120}
