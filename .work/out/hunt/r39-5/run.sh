#!/bin/bash
cd /home/user/liquid-glass; F=.work/out/hunt/r39-5
timeout ${TM:-106} node $F/go.cjs > $F/log.txt 2>&1; echo "exit $?"; cut -c1-${W:-900} $F/log.txt | tail -${L:-40}
