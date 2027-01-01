#!/bin/bash
# r.sh <app> <script> : script gets (x, {L, step, b, p...}); leftovers become a sheet
cd /home/user/liquid-glass; D=.work/out/hunt/r57-1
mkdir -p $D/run-$2; cp $D/$1.tsx $D/run-$2/$1.tsx; cp $D/$2.cjs $D/run-$2/$1.cjs; sed -i "s#require('./keys.cjs')#require('$PWD/$D/keys.cjs')#; s#require('./lib.cjs')#require('$PWD/$D/lib.cjs')#" $D/run-$2/$1.cjs
WAIT=${WAIT:-12000} PROD=${PROD-1} DIR=$D/run-$2 timeout 105 node .work/tools/scenes.cjs main $1 2>&1 | cut -c1-900 | grep -v "38;5\|    at \|PLUGIN\|waiting for a free" | tee $D/$2.log
rm -rf $D/run-$2
ls $D/$2-*.png >/dev/null 2>&1 && python3 -I $D/sheet.py $D/$2.sheet.jpg 5 520 $D/$2-*.png && rm -f $D/$2-*.png
