#!/bin/bash
# run.sh <tsx> <script> : one run, production unless PROD=
cd /home/user/liquid-glass; D=.work/out/hunt/r52-3
export PROD=${PROD-1} WAIT=${WAIT-20000}; S=$2 DIR=$D timeout ${T:-97} node .work/tools/scenes.cjs main $1 2>&1 | grep -v -i "warn\|^$" | cut -c1-900
