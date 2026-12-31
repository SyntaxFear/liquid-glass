#!/bin/bash
# r.sh <scene file> <test name> : one run of <test name>.cjs over the scenes of <scene file>.tsx
cd /home/user/liquid-glass; D=.work/out/hunt/r49-1
S=$2 WAIT=${WAIT:-20000} PROD=${PROD-1} DIR=$D timeout 97 node .work/tools/scenes.cjs main $1 2>&1 | cut -c1-900 | grep -v "38;5\|    at \|PLUGIN\|waiting for a free" | tee $D/$2.log
