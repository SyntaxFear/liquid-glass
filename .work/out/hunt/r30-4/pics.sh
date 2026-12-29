#!/bin/bash
# pics.sh "<parts>" "<frames>" themes : one run after another, taking turns with run.sh
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r30-4
for t in $3; do for p in $1; do for f in $2; do PARTS=$p FRAMES=$f THEMES=$t flock /tmp/r30-4.lock timeout 110 node .work/tools/scenes.cjs main ${N:-fr} 2>&1 | grep -E '^(PASS|FAIL)' | cut -c1-300; done; done; done
