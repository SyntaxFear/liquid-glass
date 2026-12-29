#!/bin/bash
# one.sh <slug> <part> <scenes of d>: a component's demos, then its scenes, then its frames
cd "$(dirname "$0")"; mkdir -p gl
D=$1 timeout 110 node ../../../tools/try.cjs main demos.cjs 2>&1 | grep -v ^PASS
D=$1 THEME=dark timeout 110 node ../../../tools/try.cjs main demos.cjs 2>&1 | grep -v ^PASS
[ -n "$3" ] && S=$3 ./run.sh g,d d
[ -n "$2" ] && ./comp.sh $2
echo "FINISHED $1"
