cd /home/user/liquid-glass; for d in "$@"; do D=$d timeout 110 node .work/out/hunt/r30-7/demo.cjs 2>&1 | grep -v waiting; done
