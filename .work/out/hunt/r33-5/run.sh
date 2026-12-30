#!/bin/bash
# F=<script> ./run.sh : a script over the rig
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r33-5; timeout 110 node .work/tools/scenes.cjs ${TREE:-main} rig 2>&1 | cut -c1-${W:-700}
