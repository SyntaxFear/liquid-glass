#!/bin/bash
# run.sh <test>: runs <test>.cjs on the scenes of screens.tsx
cd /home/user/liquid-glass; H=.work/out/hunt/r39-6; R=$H/t-$1; mkdir -p $R; cp $H/screens.tsx $R/$1.tsx; cp $H/$1.cjs $R/$1.cjs; sed -i "s#require('./rig#require('../rig#" $R/$1.cjs
H0=$PWD/.work/out/hunt/r39-6
DIR=$R timeout ${T:-108} node .work/tools/scenes.cjs main $1; rm -rf $R; python3 $H/cmp.py
