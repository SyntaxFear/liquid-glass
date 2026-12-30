#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r37-6 timeout 110 node .work/tools/scenes.cjs main props 2>&1 | cut -c1-600
