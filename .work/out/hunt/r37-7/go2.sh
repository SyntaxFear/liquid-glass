#!/bin/bash
# go2.sh <scene file> <script>: with a .cjs of another name
cd /home/user/liquid-glass; D=.work/out/hunt/r37-7; cp $D/$1.cjs /tmp/keep7.cjs; [ "$1" != "$2" ] && cp $D/$2.cjs $D/$1.cjs; DIR=$D timeout 110 node .work/tools/scenes.cjs main $1 2>&1 | grep -v "waiting for a free"; cp /tmp/keep7.cjs $D/$1.cjs
