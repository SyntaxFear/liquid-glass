#!/bin/bash
# run.sh s <slug> | t <file>
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r25-3
[ $1 = s ] && timeout 110 node .work/tools/scenes.cjs main kit $2 $3 2>&1 | grep -v "kit\|at async\|38;5" | cut -c1-900 || true
[ $1 = t ] && timeout 110 node .work/tools/try.cjs main $DIR/$2.cjs 2>&1 || true
