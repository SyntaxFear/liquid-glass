#!/bin/bash
# run.sh <tsx[,tsx]> <cjs>   env: T, TREE, PATCH, ALL=1 shows passes
cd /home/user/liquid-glass
DIR=.work/out/hunt/r30-5 timeout ${T:-110} node -e "const s=require('./.work/tools/scenes.cjs');s.run(process.env.TREE||'main','$1'.split(','),require('./.work/out/hunt/r30-5/$2.cjs'))" 2>&1 | { [ -n "$ALL" ] && cat || grep -v "^PASS"; } | cut -c1-900
