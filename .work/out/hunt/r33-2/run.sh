#!/bin/bash
# T=<test> [MODE=…] ./run.sh : the test of that name on the scenes of kit.tsx
cd /home/user/liquid-glass && DIR=.work/out/hunt/r33-2 timeout 110 node .work/tools/scenes.cjs ${TREE:-main} ${F:-kit} 2>&1
