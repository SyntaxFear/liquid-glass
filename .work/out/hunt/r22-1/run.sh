cd /home/user/liquid-glass; DIR=.work/out/hunt/r22-1 timeout 170 node .work/tools/scenes.cjs main "$@" 2>&1 | cut -c1-1500
