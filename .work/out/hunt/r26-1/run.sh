#!/bin/bash
cd /home/user/liquid-glass; f=$1; shift; for x in "$@"; do echo "== $x"; PART=$x DIR=.work/out/hunt/r26-1 timeout 110 node .work/tools/scenes.cjs main $f 2>&1 | grep -v 'free slot' | cut -c1-500 | tail -30; done
