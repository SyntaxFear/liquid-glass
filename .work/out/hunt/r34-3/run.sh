#!/bin/bash
# run.sh <name>: only what fails, and the count
cd /home/user/liquid-glass; DIR=.work/out/hunt/r34-3 timeout ${T:-115} node .work/tools/scenes.cjs main $1 > /tmp/r34-3-$1.log 2>&1; grep -c ^PASS /tmp/r34-3-$1.log; grep -v ^PASS /tmp/r34-3-$1.log | grep -A6 -E "^FAIL|FAILED|ALL|rror|^LOG" | cut -c1-600 | head -${H:-60}
