#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r38-7 timeout 110 node .work/tools/scenes.cjs main $* 2>&1 | grep --line-buffered -v '^same' | cut -c1-700
