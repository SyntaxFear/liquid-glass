#!/bin/bash
# run.sh <script> with env; one browser run
cd /home/user/liquid-glass; D=.work/out/hunt/r38-5; [ -f $D/$1.tsx ] || cp $D/lab.tsx $D/$1.tsx
DIR=$D timeout ${TO:-110} node .work/tools/scenes.cjs main $1 2>&1 | grep -v "waiting for a free" | cut -c1-420 | grep -v "^ *at \|38;5" | tail -${TAIL:-40}
