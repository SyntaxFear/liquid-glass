#!/bin/bash
# run.sh <tsx> <script>   the script <script>.cjs on the scenes of <tsx>.tsx (PROD=0: development)
cd /home/user/liquid-glass; D=.work/out/hunt/r58-6; T=$D/t/$2; mkdir -p $T; cp $D/$1.tsx $T/$1.tsx; cp $D/$2.cjs $T/$1.cjs
[ "$PROD" = 0 ] && P= || P=1
DIR=$T PATCH=$FIX WAIT=${WAIT:-7000} PROD=$P timeout 98 node .work/tools/scenes.cjs main $1 2>&1 | grep -v "^PASS" | cut -c1-900
