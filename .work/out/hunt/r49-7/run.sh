#!/bin/bash
# run.sh <script> [built name]
cd /home/user/liquid-glass/.work/out/hunt/r49-7; WAIT=60000 timeout 97 node runner.cjs run ${2:-prod} $1 2>&1
