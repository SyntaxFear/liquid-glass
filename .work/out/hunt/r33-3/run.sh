#!/bin/bash
# run.sh <name>: one run, its words in <name>.log
cd /home/user/liquid-glass; DIR=.work/out/hunt/r33-3 timeout ${T:-230} node .work/tools/scenes.cjs main $1 > .work/out/hunt/r33-3/$1.log 2>&1; cut -c1-${W:-900} .work/out/hunt/r33-3/$1.log
