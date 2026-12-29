#!/bin/bash
cd /home/user/liquid-glass; ONLY=$1 flock .work/out/hunt/r30-1/lock timeout 110 node .work/tools/try.cjs main .work/out/hunt/r30-1/d.cjs 2>&1 | sed "s,\x1b\[[0-9;]*m,,g" | grep -vE "^ +at " | cut -c1-600
