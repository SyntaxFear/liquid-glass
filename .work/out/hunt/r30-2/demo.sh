#!/bin/bash
# demo.sh <slug> <theme> [ids]: the demos of one, between two runs of the queue
D=/home/user/liquid-glass/.work/out/hunt/r30-2; cd $D; Q=$(cat queue.pid); K="$Q $(pgrep -P $Q -f queue.sh)"; kill -STOP $K 2>/dev/null
for i in $(seq 200); do R=0; for p in $(pgrep -f 'work/tools/(scenes|try).cjs'); do { tr '\0' '\n' < /proc/$p/environ | grep -q '^DIR=.work/out/hunt/r30-2$' || ps -o args= -p $p | grep -q 'r30-2/demos'; } 2>/dev/null && case "$(ps -o stat= -p $p)" in Z*|T*) ;; *) R=1;; esac; done; [ $R = 0 ] && break; sleep 1; done
cd /home/user/liquid-glass; IDS=$3 ONLY=$1 THEME=$2 timeout 110 node .work/tools/try.cjs main $D/demos.cjs 2>&1 | cut -c1-300; kill -CONT $K 2>/dev/null
