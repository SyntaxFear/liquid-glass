#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r32-2 timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} "$@" 2>&1 | grep -v 'free slot' | cut -c1-${CUT:-900}
