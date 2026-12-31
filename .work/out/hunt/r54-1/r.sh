#!/bin/bash
cd /home/user/liquid-glass; D=.work/out/hunt/r54-1
export PATCH;WAIT=${WAIT:-20000} PROD=${PROD-1} DIR=$D/run-$2 ; mkdir -p $D/run-$2; cp $D/$1.tsx $D/run-$2/$1.tsx; cp $D/$2.cjs $D/run-$2/$1.cjs; sed -i "s#require('./lib.cjs')#require('$PWD/$D/lib.cjs')#" $D/run-$2/$1.cjs
WAIT=${WAIT:-20000} PROD=${PROD-1} DIR=$D/run-$2 timeout 97 node .work/tools/scenes.cjs main $1 2>&1 | cut -c1-900 | grep -v "38;5\|    at \|PLUGIN\|waiting for a free" | tee $D/$2.log
rm -rf $D/run-$2
