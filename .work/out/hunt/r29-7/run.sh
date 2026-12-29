#!/bin/bash
export N; cd /home/user/liquid-glass; DIR=.work/out/hunt/r29-7 timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} ${N:-frames} 2>&1 | cut -c1-900
