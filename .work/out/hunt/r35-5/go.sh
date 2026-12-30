#!/bin/bash
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r35-5; timeout 175 node .work/tools/scenes.cjs main parts "$@" 2>&1 | grep -v '^— parts'
