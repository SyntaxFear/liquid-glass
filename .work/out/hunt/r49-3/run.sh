#!/bin/bash
# run.sh <script,script> : one run, production unless PROD=
cd /home/user/liquid-glass; mkdir -p .work/out/hunt/r49-3/pic
export PROD=${PROD-1} WAIT=${WAIT-20000}; S=$1 DIR=.work/out/hunt/r49-3 timeout ${T:-96} node .work/out/hunt/r49-3/go.cjs
