#!/bin/bash
# r.sh <tree> <name> : one run, its output in a file
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r38-8
timeout 280 node .work/tools/scenes.cjs $1 $2 2>&1 | grep --line-buffered -v "^    at" > $DIR/$2-$1${PATCH:+-p}.log
