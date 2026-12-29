cd /home/user/liquid-glass; DIR=.work/out/hunt/r31-2 timeout ${T:-110} node .work/tools/scenes.cjs ${TREE:-main} "$@" 2>&1 | cut -c1-500 | head -${L:-90}
