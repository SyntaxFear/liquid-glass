#!/bin/bash
# run1.sh <file> <log>: one run, again if the queue took its time
export HOME38=/home/user/liquid-glass/.work/out/hunt/r38-1; cd /home/user/liquid-glass; L=$HOME38/$2.log
for t in 1 2 3 4; do flock $HOME38/.lock env DIR=$HOME38 timeout 110 node .work/tools/scenes.cjs main $1 > $L 2>&1; grep -q 'PASS$\|FAILED' $L && break; done
