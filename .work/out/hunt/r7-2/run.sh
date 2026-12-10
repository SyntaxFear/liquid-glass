#!/bin/bash
# run.sh <script> : 110 s, plain log
timeout 270 node lab.cjs ${TREE:-main} $1 > log-$$.txt 2>&1; grep -v "^    at" log-$$.txt | cut -c1-1000 | head -${N:-70}; rm log-$$.txt
