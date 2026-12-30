#!/bin/bash
# run.sh <script.cjs> : app.tsx with that script
cd /home/user/liquid-glass; D=.work/out/hunt/r37-6; cp $D/$1 $D/app.cjs; DIR=$D timeout 110 node .work/tools/scenes.cjs main app 2>&1 | cut -c1-600
