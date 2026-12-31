#!/bin/bash
# r.sh <name>…  runs <name>.tsx/.cjs of this folder
cd /home/user/liquid-glass; DIR=.work/out/hunt/r51-6 PROD=${PROD-1} timeout 98 node .work/tools/scenes.cjs main "$@" 2>&1 | cut -c1-1200 | grep -v "38;5\|    at \|PLUGIN\|waiting for a free"
