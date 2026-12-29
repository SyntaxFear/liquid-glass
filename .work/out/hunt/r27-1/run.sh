#!/bin/bash
cd /home/user/liquid-glass; f=$1; shift; for x in "$@"; do echo "== $x"; PART=$x DIR=.work/out/hunt/r27-1 timeout 110 node .work/tools/scenes.cjs ${T:-main} $f 2>&1 | grep -v 'free slot' | cut -c1-600 | sed "s,\x1b\[[0-9;]*m,,g" | grep -vE "^ +at |^ +│|errors:" | tail -60; done
