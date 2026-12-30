#!/bin/bash
# run.sh <file> <log>: goes on from where the time ran out. (flock: one browser at a time.)
export HOME38=/home/user/liquid-glass/.work/out/hunt/r38-1; cd /home/user/liquid-glass; L=$HOME38/$2.log; : > $L; export FROM=0
for t in $(seq 1 60); do
  flock $HOME38/.lock env DIR=$HOME38 timeout 110 node .work/tools/scenes.cjs main $1 > $L.now 2>&1; grep -v 'free slot\|^—\|ALL PASS\|^#' $L.now >> $L
  n=$(grep -o '^#[0-9]*' $L.now | tail -1 | cut -c2-); [ -n "$n" ] && FROM=$((n+1)); grep -q '^END' $L.now && break
done; rm -f $L.now
