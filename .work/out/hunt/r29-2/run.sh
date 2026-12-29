#!/bin/bash
# run.sh <file>, with PARTS/FRAMES/WIDTH/ONLY/PATCH in the environment. Only what failed, and the count.
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r29-2; timeout 110 node .work/tools/scenes.cjs ${TREE:-main} $1 > $DIR/log-$1.txt 2>&1; echo "exit $?"
if [ -n "$V" ]; then cut -c1-700 $DIR/log-$1.txt; else grep -c '^PASS' $DIR/log-$1.txt; grep -vE "^PASS|^— |waiting" $DIR/log-$1.txt | cut -c1-600 | head -${H:-60}; fi
