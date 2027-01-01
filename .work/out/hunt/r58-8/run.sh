#!/bin/bash
# run.sh <tsx> [cjs] [tree]
cd /home/user/liquid-glass; H=/home/user/liquid-glass/.work/out/hunt/r58-8; N=${2:-$1}; mkdir -p $H/t/$N; cp $H/$1.tsx $H/t/$N/$1.tsx; echo "module.exports=require('$H/$N.cjs')" > $H/t/$N/$1.cjs
DIR=$H/t/$N PROD=${PROD-1} timeout ${T:-98} node .work/tools/scenes.cjs ${3:-main} $1 2>&1 | grep -v '^$' | grep -v "^    at \|^— \|│" | cut -c1-${CUT:-700}
