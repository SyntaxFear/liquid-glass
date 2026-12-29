#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r25-4 timeout ${T:-230} node .work/tools/scenes.cjs main kit "$@" 2>&1 | cut -c1-420
