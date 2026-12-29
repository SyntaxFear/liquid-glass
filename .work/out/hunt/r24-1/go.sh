#!/bin/bash
# go.sh s|d <name> : scenes or demos
cd /home/user/liquid-glass; R=.work/out/hunt/r24-1
if [ $1 = s ]; then DIR=$R timeout 110 node .work/tools/scenes.cjs main $2 2>&1; else timeout 110 node .work/tools/try.cjs main $R/$2.cjs 2>&1; fi | grep -v '^ *at \|waiting' | cut -c1-700 | head -${3:-60}
