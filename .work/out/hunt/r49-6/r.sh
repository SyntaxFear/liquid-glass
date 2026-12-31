#!/bin/bash
# r.sh <tsx name> <script.cjs>  (makes <tsx>.cjs point at the script)
cd /home/user/liquid-glass; D=.work/out/hunt/r49-6; T=$D/tmp-$2; mkdir -p $T; cp $D/$1.tsx $T/$1.tsx; echo "module.exports = require('/home/user/liquid-glass/$D/$2.cjs')" > $T/$1.cjs
PROD=${PROD-1} DIR=$T timeout ${TO:-97} node .work/tools/scenes.cjs main $1 2>&1 | cut -c1-1800; rm -rf $T
