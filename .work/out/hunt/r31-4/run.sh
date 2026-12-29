#!/bin/bash
# run.sh <file> : one run, quiet
cd /home/user/liquid-glass; DIR=.work/out/hunt/r31-4 timeout 110 node .work/tools/scenes.cjs main "$@" 2>&1 | grep -v 'waiting for a free\|willReadFreq' | cut -c1-${W:-500}
