#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r29-5 timeout 110 node .work/tools/scenes.cjs ${TREE:-main} "$1" 2>&1 | grep -v "waiting for a free" | cut -c1-${CUT:-600}
