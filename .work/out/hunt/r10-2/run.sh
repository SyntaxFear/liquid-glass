#!/bin/bash
# [SCENES=a,b] [TREE=main] run.sh <script.cjs> : scenes and script beside this file; libraries from the scratchpad (libs/)
cd "$(dirname "$0")"; timeout ${T:-110} node lab.cjs ${TREE:-main} $1 > log-$$.txt 2>&1; grep -v "^    at" log-$$.txt | cut -c1-900 | head -${N:-90}; rm log-$$.txt
