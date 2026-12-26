#!/bin/bash
# [ENV] go.sh <scene> <script> [log]
cd "$(dirname "$0")"; SCENES=$1 timeout ${T:-170} node lab.cjs ${TREE:-main} $2 > ${3:-$2}.txt 2>&1
