#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r37-7 timeout 110 node .work/tools/scenes.cjs main app 2>&1 | grep -v "waiting for a free"
