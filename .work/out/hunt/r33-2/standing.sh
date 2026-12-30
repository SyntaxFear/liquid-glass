#!/bin/bash
# The components' own standing tests with the repairs in
cd /home/user/liquid-glass; for s in "$@"; do PATCH=.work/out/hunt/r33-2/patches.cjs timeout 170 node .work/tools/scenes.cjs main $s 2>&1 | grep -vE '^PASS' | tail -8; done
