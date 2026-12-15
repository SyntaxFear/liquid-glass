#!/bin/bash
# go.sh group group …: each "a,b,c" one run
cd /home/user/liquid-glass/.work/out/hunt/r2-9
for g in "$@"; do G=$g timeout 420 node ../../../tools/try.cjs main motion.cjs; done
