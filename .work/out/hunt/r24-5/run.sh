#!/bin/bash
# run.sh s <name> | d <script>
cd /home/user/liquid-glass; D=.work/out/hunt/r24-5
if [ $1 = s ]; then DIR=$D timeout 110 node .work/tools/scenes.cjs main $2; else timeout 110 node .work/tools/try.cjs main $D/$2.cjs; fi
