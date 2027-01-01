cd /home/user/liquid-glass
for r in "$@"; do node .work/out/hunt/r56-7/kit.cjs ${r/-/ } ; s=$SECONDS
DIR=.work/out/hunt/r56-7/kit PATCH=.work/out/hunt/r56-7/patches.cjs timeout 100 node .work/tools/scenes.cjs main pdf-viewer > .work/out/hunt/r56-7/kit/log 2>&1; c=$?
echo "== $r exit $c $((SECONDS-s))s ok $(grep -ci '^ *\(ok\|pass\)' .work/out/hunt/r56-7/kit/log)"; grep -v -i '^ *\(ok\|pass\) ' .work/out/hunt/r56-7/kit/log | tail -6 | cut -c1-400; done
