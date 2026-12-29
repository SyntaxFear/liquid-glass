#!/bin/bash
# run.sh <file> <cases,…>
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r26-6 ONLY=$2; timeout 110 node .work/tools/scenes.cjs ${TREE:-main} $1 > $DIR/log.txt 2>&1; cut -c1-1000 $DIR/log.txt
