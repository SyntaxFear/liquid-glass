#!/bin/bash
# run.sh <tsx> <cjs> [lines]: one test on one file of scenes (parts.tsx always beside it)
cd /home/user/liquid-glass; H=.work/out/hunt/r36-4; T=$(mktemp -d $H/t.XXXX); cp $H/*.tsx $T/; echo 'module.exports = async () => {}' > $T/parts.cjs; sed "s#__dirname#'/home/user/liquid-glass/$H'#g" $H/$2.cjs > $T/$1.cjs; S="parts $1"; [ $1 = parts ] && S=parts; DIR=$T timeout 110 node .work/tools/scenes.cjs main $S 2>&1 | tail -${3:-60}; rm -rf $T
