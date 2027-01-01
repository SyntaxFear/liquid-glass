#!/bin/bash
# line.sh <slug> <A> <B> <words>
cd /home/user/liquid-glass/.work/out/hunt/r55-7; echo "$1 A=$2 B=$3" >> progress.txt; echo "- $1: $4" >> findings.md; ../../../tools/status.sh r55 34
