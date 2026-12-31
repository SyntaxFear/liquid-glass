#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r52-5 WAIT=${WAIT:-12000} timeout 98 node .work/tools/scenes.cjs main "$@" 2>&1 | cut -c1-1100 | grep -v "38;5\|    at \|PLUGIN\|waiting for a free"
