#!/bin/bash
# run.sh <file> [ONLY list]; TREE, PATCH, T
cd /home/user/liquid-glass; ONLY=$2 DIR=.work/out/hunt/r29-1 timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} $1 2>&1 | grep -v 'free slot' | sed "s,\x1b\[[0-9;]*m,,g" | cut -c1-1100 | tail -${L:-150}
