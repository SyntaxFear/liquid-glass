#!/bin/bash
# run.sh <script> [scenes file, a]
cd /home/user/liquid-glass; D=.work/out/hunt/r49-2; S=${2:-a}; [ "$1" = "$S" ] || cp $D/$S.tsx $D/$1.tsx
SLUG=$1 WAIT=${WAIT:-20000} PROD=${PROD-1} DIR=$D timeout ${T:-98} node .work/tools/scenes.cjs main $1 2>&1 | grep -v waiting | cut -c1-700
[ "$1" = "$S" ] || rm -f $D/$1.tsx
