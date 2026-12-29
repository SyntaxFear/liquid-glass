#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r28-7 timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} ${N:-a} 2>&1 | cut -c1-1500
