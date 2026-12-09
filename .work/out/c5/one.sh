#!/bin/bash
# one.sh <tree> <ph> <slow> <mode> [name]: one run into <name|tree>.d|p<slow><mode>.log
cd /home/user/liquid-glass/.work/tools; n=${5:-$1}; PH=$2 SLOW=$3 MODE=$4 timeout 900 node scroller.cjs $1 > ../out/c5/$n.$([ $2 = 1 ] && echo p || echo d)$3-$4.log 2>&1
