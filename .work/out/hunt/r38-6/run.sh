#!/bin/bash
# run.sh <tsx> <cjs>: ONLY=regexp
cd /home/user/liquid-glass; export FORCE_COLOR=0; node --check .work/out/hunt/r38-6/lib.js && node --check .work/out/hunt/r38-6/$2.cjs || exit 1; T=$(mktemp -d); cp .work/out/hunt/r38-6/$1.tsx $T/; sed "s#'./lib.js'#'/home/user/liquid-glass/.work/out/hunt/r38-6/lib.js'#" .work/out/hunt/r38-6/$2.cjs > $T/$1.cjs; DIR=$T timeout 110 node .work/tools/scenes.cjs main $1 2>&1 | cut -c1-900 | head -40; rm -rf $T
