#!/bin/bash
cd /home/user/liquid-glass; D=.work/out/hunt/r38-4; N=${1:-one}; DIR=$D timeout 110 node .work/tools/scenes.cjs main $N > $D/log-$N.txt 2>&1; grep -v "^same" $D/log-$N.txt | cut -c1-${W:-230} | head -${L:-110}; echo "same: $(grep -c ^same $D/log-$N.txt)"
