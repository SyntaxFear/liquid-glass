#!/bin/bash
cd /home/user/liquid-glass; DIR=${DIR-.work/out/hunt/r50-8} PROD=${PROD-1} timeout ${T:-98} node .work/tools/scenes.cjs main $1 2>&1 | grep -v '^$' | grep -v "^    at \|waiting for a free\|^— \|│" | cut -c1-${CUT:-900}
