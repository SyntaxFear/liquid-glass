#!/bin/bash
# run.sh <name> [KEY=val ...]: node scenes.cjs main <name>
cd /home/user/liquid-glass; n=$1; shift
env DIR=.work/out/hunt/r34-6 "$@" timeout 110 node .work/tools/scenes.cjs main $n 2>&1 | grep -v "^PASS\|^ok " | cut -c1-900
