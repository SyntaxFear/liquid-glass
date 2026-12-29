#!/bin/bash
# run2.sh <module of scenes> <driver file>
cd /home/user/liquid-glass; DIR=.work/out/hunt/r30-1 flock .work/out/hunt/r30-1/lock timeout ${T:-110} node -e "require('./.work/tools/scenes.cjs').run('${TREE:-main}', '$1'.split(','), require('./.work/out/hunt/r30-1/$2.cjs'))" 2>&1 | sed "s,\x1b\[[0-9;]*m,,g" | grep -vE "^ +at |^ +│" | cut -c1-${C:-900} | tail -${L:-120}
