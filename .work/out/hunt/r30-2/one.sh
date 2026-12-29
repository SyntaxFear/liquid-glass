#!/bin/bash
# one.sh <slug> <themes> <frames> [rest] : one extra glass run between two of the queue, sheet-<slug>-<theme>1z.png
D=/home/user/liquid-glass/.work/out/hunt/r30-2; cd $D
export ONLY=$1 GL=1 THEMES=$2 FRAMES=$3 REST=${4:-4000} TAG=z COLS=${COLS:-4} CELL=${CELL:-400}
Q=$(cat queue.pid); K="$Q $(pgrep -P $Q -f queue.sh)"; kill -STOP $K 2>/dev/null
for i in $(seq 200); do R=0; for p in $(pgrep -f 'work/tools/(scenes|try).cjs'); do { tr '\0' '\n' < /proc/$p/environ | grep -q '^DIR=.work/out/hunt/r30-2$' || ps -o args= -p $p | grep -q 'r30-2/demos'; } 2>/dev/null && case "$(ps -o stat= -p $p)" in Z*|T*) ;; *) R=1;; esac; done; [ $R = 0 ] && break; sleep 1; done
cp pics.cjs fr.cjs; cd /home/user/liquid-glass; DIR=.work/out/hunt/r30-2 timeout 110 node .work/tools/scenes.cjs main fr 2>&1 | cut -c1-300
kill -CONT $K 2>/dev/null
