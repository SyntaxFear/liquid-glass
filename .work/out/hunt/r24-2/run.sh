#!/bin/bash
cd /home/user/liquid-glass; ONLY=$2 DIR=.work/out/hunt/r24-2 timeout 118 node .work/tools/scenes.cjs main $1 2>&1 | grep -v '^    at\|^$' | cut -c1-${W:-500} | head -${H:-60}
