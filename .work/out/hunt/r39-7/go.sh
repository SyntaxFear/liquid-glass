#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r39-7 timeout 110 node .work/tools/scenes.cjs main $* 2>&1 | cut -c1-900
