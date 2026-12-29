#!/bin/bash
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r22-6; timeout 110 node .work/tools/scenes.cjs main "$@" 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | cut -c1-600 | tail -${T:-70}
