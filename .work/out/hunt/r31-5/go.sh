#!/bin/bash
# go.sh <scene file> <script>: runs scenes of one file with another script
cd /home/user/liquid-glass/.work/out/hunt/r31-5; D=$(mktemp -d); cp $1.tsx $D/$1.tsx; [ -f shared.tsx ] && cp shared.tsx $D/; sed "s#__dirname#'$PWD'#g" $2.cjs > $D/$1.cjs
cd /home/user/liquid-glass; DIR=$D timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} $1 2>&1 | grep -v "waiting for a free" | grep -v "^ .*\[38\|^    at" | cut -c1-${CUT:-700}; rm -r $D
