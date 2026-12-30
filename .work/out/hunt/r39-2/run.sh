#!/bin/bash
# run.sh <scene> : env passes
cd /home/user/liquid-glass; DIR=.work/out/hunt/r39-2 timeout ${T:-108} node .work/tools/scenes.cjs ${TREE:-main} $1 > .work/out/hunt/r39-2/$1.log 2>&1; cut -c1-${C:-900} .work/out/hunt/r39-2/$1.log
