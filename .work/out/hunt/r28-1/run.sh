#!/bin/bash
cd /home/user/liquid-glass; f=$1; shift; for x in "${@:-all}"; do echo "== $x"; PART=$x DIR=.work/out/hunt/r28-1 timeout 110 node .work/tools/scenes.cjs ${T:-main} $f $ALSO 2>&1 | grep -v 'free slot' | cut -c1-700 | sed "s,\x1b\[[0-9;]*m,,g" | grep -vE "^ +at |^ +│|errors:" | tail -70; done
