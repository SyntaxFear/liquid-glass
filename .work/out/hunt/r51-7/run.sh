#!/bin/bash
# run.sh <tsx> <script>
cd /home/user/liquid-glass; D=.work/out/hunt/r51-7; T=$D/t/$2; mkdir -p $T; cp $D/$1.tsx $T/$1.tsx; cp $D/$2.cjs $T/$1.cjs
DIR=$T WAIT=${WAIT:-30000} PROD=${PROD-1} timeout 99 node .work/tools/scenes.cjs main $1 2>&1 | grep -v "^PASS" | cut -c1-1400
