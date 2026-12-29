#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r25-7 timeout ${T:-110} node .work/tools/scenes.cjs main ${N:-p} 2>&1 | cut -c1-900
