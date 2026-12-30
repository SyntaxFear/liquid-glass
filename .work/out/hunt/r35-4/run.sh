#!/bin/bash
cd /home/user/liquid-glass; DIR=.work/out/hunt/r35-4 timeout ${T:-110} node .work/tools/scenes.cjs main "$@" > .work/out/hunt/r35-4/$1.log 2>&1; echo "exit $?"; grep -v "has a test" .work/out/hunt/r35-4/$1.log | cut -c1-${C:-900}
