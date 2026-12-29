#!/bin/bash
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r29-4; n=${N:-kit}
timeout 110 node .work/tools/scenes.cjs ${TREE:-main} $n > /tmp/r29-4.log 2>&1
grep -vE '^PASS|^ +at |waiting for a free' /tmp/r29-4.log | cut -c1-${W:-500} | tail -${T:-40}; echo "pass $(grep -c ^PASS /tmp/r29-4.log)"
