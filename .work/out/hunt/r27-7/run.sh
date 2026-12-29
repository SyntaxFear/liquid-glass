#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r27-7 timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} ${N:-a} 2>&1 | cut -c1-1200
