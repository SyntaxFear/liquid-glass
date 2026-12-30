#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r33-4 timeout ${TT:-110} node .work/tools/scenes.cjs ${TREE:-main} "$@" 2>&1 | grep -v 'free slot' | cut -c1-${CUT:-500}
