#!/bin/bash
# go.sh <test in t/> : runs it
cd /home/user/liquid-glass; T=$1 DIR=.work/out/hunt/r38-3 timeout 110 node .work/tools/scenes.cjs main s rig 2>&1 | grep -v 'lib.cjs:\|scenes.cjs:\|node_modules\|waiting for\|— rig' | head -40 | cut -c1-${W:-900}
