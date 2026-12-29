#!/bin/bash
# loop.sh <tree> <name> <times>: the same run again until it is through; each under 110 s, one at a time.
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r30-8
for i in $(seq ${3:-6}); do o=$(timeout 110 node .work/tools/scenes.cjs $1 $2 2>&1); echo "$o" | grep -v "^—\|waiting" | cut -c1-600; echo "$o" | grep -q "left 0" && break; done
