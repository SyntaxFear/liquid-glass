#!/bin/bash
# chain.sh scene key...   one after another; what does not fit in the time is done theme by theme
cd /home/user/liquid-glass; s=$1; shift; H=.work/out/hunt/r30-7
for k in "$@"; do rm -f $H/sheet-$k.png
K=$k DIR=$H M=${M:-gl-light,gl-dark,no-light} timeout 110 node .work/tools/scenes.cjs main $s 2>&1 | grep -v '^—\|waiting\|nests forms'
[ -f $H/sheet-$k.png ] || for m in gl-light gl-dark no-light; do K=$k SUF=-$m DIR=$H M=$m timeout 110 node .work/tools/scenes.cjs main $s 2>&1 | grep -v '^—\|waiting\|nests forms'; done; done
