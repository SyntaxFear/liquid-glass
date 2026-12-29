#!/bin/bash
# run.sh <file> [ONLY]
cd /home/user/liquid-glass; ONLY=$2 DIR=.work/out/hunt/r25-2 timeout 118 node .work/tools/scenes.cjs main ring $1 2>&1 | grep -v '^    at\|^$' | cut -c1-${W:-700} | head -${H:-90}
