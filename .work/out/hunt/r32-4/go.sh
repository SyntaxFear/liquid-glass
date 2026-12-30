cd /home/user/liquid-glass; DIR=.work/out/hunt/r32-4 timeout 110 node .work/tools/scenes.cjs main "$@" 2>&1 | cut -c1-${CUT:-700}
