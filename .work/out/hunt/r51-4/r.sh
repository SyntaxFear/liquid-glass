cd /home/user/liquid-glass; DIR=.work/out/hunt/r51-4 timeout 98 node .work/tools/scenes.cjs main "$@" 2>&1 | grep -v '^✓' | cut -c1-600
