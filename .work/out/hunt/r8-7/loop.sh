#!/bin/bash
# loop.sh <script> : again until it no longer says MORE
cd /home/user/liquid-glass/.work/out/hunt/r8-7
for i in $(seq 1 60); do timeout 110 node ../../../tools/try.cjs ${TREE:-main} $1 > $1.log 2>&1; cat $1.log >> $1.all; grep -q MORE $1.log || break; done; echo done $i
