#!/bin/bash
# run.sh <tsx name[,name]> <cjs file>
cd /home/user/liquid-glass
DIR=.work/out/hunt/r29-6 timeout ${T:-110} node -e "const s=require('./.work/tools/scenes.cjs');s.run(process.env.TREE||'main','$1'.split(','),require('./.work/out/hunt/r29-6/$2.cjs'))" 2>&1 | grep -v "^PASS" | cut -c1-700
