#!/bin/bash
# go.sh <parts> <frames per run, ;-separated> <themes>: pictures of each, one run at a time
cd /home/user/liquid-glass
IFS=';' read -ra F <<< "${2:-Page,Popover;Dialog,Sheet}"
for t in ${3:-light}; do for f in "${F[@]}"; do s=$SECONDS; NAME="$1-${f//,/-}${TAG}" ONLY=$1 FRAMES=$f THEME=$t DIR=.work/out/hunt/r30-6 flock .work/out/hunt/r30-6/.lock timeout 110 node .work/tools/scenes.cjs main g 2>&1 | grep -v ^PASS; echo "$t $f $((SECONDS-s))s"; done; done
