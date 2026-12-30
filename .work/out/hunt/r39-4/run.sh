#!/bin/bash
# T=<screen> V=desk|phone TH=light|dark ./run.sh
cd /home/user/liquid-glass; D=/home/user/liquid-glass/.work/out/hunt/r39-4
K=$D/kit.cjs DIR=$D timeout 110 node .work/tools/scenes.cjs main s 2>&1 | grep -v "waiting for a free\|38;5\|^ *at " | cut -c1-1500 | tail -50
