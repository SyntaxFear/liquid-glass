#!/bin/bash
# run.sh <file>
cd /home/user/liquid-glass; DIR=.work/out/hunt/r51-2 WAIT=${WAIT:-20000} timeout 98 node .work/tools/scenes.cjs main $1 2>&1 | cut -c1-${CUT:-900}
