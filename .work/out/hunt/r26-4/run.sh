#!/bin/bash
# run.sh <file>: my scenes; run.sh d <file>: a script over the docs' demos
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r26-4
[ "$1" = d ] && { timeout 110 node .work/tools/try.cjs main $DIR/$2.cjs 2>&1 | cut -c1-700; exit; }
timeout 110 node .work/tools/scenes.cjs main "$@" 2>&1 | grep -v 'at async\|38;5' | cut -c1-800
