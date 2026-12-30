#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r35-6 timeout 110 node .work/tools/scenes.cjs main "$@" 2>&1 | grep -v '^$' | cut -c1-1500 | tail -${TAIL:-70}
