#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r32-3 timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} $1 2>&1 | sed "s,\x1b\[[0-9;]*m,,g" | grep -vE "^ +at |waiting for a free|willReadFreq" | cut -c1-${C:-600} | tail -${L:-100}
