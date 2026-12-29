#!/bin/bash
cd /home/user/liquid-glass; D=.work/out/hunt/r30-2
for s in "$@"; do $D/queue.sh $s; for t in light dark; do [ -f $D/demo-$s-$t.png ] || { ONLY=$s THEME=$t timeout 110 node .work/tools/try.cjs main $D/demos.cjs; echo "exit $?"; } >> $D/d-$s.txt 2>&1; done; echo done >> $D/d-$s.txt; done
