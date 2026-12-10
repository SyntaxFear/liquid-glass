#!/bin/bash
# batch.sh theme from to
cd /home/user/liquid-glass/.work/out/hunt/r2-9; n=0
mapfile -t ids < ../../../ids.txt
for ((i=$2;i<$3;i+=12)); do s=$(IFS=,; echo "${ids[*]:i:12}"); IDS="$s" TH=$1 N=n$(printf %03d $i) timeout 420 node ../../../tools/try.cjs main many.cjs; done
