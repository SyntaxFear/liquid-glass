#!/bin/bash
cd /home/user/liquid-glass; WAIT=${WAIT:-20000} DIR=.work/out/hunt/r53-4 timeout ${T:-95} node .work/tools/scenes.cjs main "$@"
