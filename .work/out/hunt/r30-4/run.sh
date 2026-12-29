#!/bin/bash
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r30-4; n=${N:-fr}
flock /tmp/r30-4.lock timeout ${LIM:-110} node .work/tools/scenes.cjs ${TREE:-main} $n > /tmp/r30-4.log 2>&1; echo "exit $?"
grep -vE '^PASS|^ +at |waiting for a free' /tmp/r30-4.log | cut -c1-${W:-420} | tail -${T:-50}; echo "pass $(grep -c ^PASS /tmp/r30-4.log)"
