#!/bin/bash
# run2.sh <tsx> <cjs>
cd /home/user/liquid-glass; H=/home/user/liquid-glass/.work/out/hunt/r51-8; mkdir -p $H/t/$2; cp $H/$1.tsx $H/t/$2/$1.tsx; echo "module.exports=require('$H/$2.cjs')" > $H/t/$2/$1.cjs
DIR=$H/t/$2 PROD=${PROD-1} timeout ${T:-98} node .work/tools/scenes.cjs main $1 2>&1 | grep -v '^$' | grep -v "^    at \|^— \|│" | cut -c1-${CUT:-600}
