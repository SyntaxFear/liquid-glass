#!/bin/bash
# go.sh <name> <ONLY parts, one run each>
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r28-4; n=$1; shift
for o in "$@"; do echo "## $o"; ONLY=$o timeout 115 node .work/tools/scenes.cjs main $n > /tmp/r28-4.log 2>&1; grep -E 'is not exported|MISSING|Unexpected|Could not|Error:' /tmp/r28-4.log | head -5 | cut -c1-300; grep -vE '^ +at |waiting for a free' /tmp/r28-4.log | cut -c1-700 | tail -${T:-32}; done
