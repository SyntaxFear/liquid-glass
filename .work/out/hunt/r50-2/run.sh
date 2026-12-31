#!/bin/bash
# run.sh <file> [ONLY]
cd /home/user/liquid-glass; ONLY=$2 DIR=.work/out/hunt/r50-2 WAIT=20000 timeout 98 node .work/tools/scenes.cjs main $1 2>&1 | cut -c1-${CUT:-900}
