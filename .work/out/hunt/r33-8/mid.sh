cd /home/user/liquid-glass
for re in "$@"; do echo "## $re"; ONLY="$re" DIR=.work/out/hunt/r33-8 timeout 280 node .work/tools/scenes.cjs main mid 2>&1 | grep -v waiting | cut -c1-500; done
