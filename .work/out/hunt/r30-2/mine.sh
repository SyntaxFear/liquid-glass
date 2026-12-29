#!/bin/bash
# mine.sh <script> : holds my queue between two runs, does this one, lets the queue go on (one browser run at a time)
D=/home/user/liquid-glass/.work/out/hunt/r30-2; Q=$(cat $D/queue.pid); K="$Q $(pgrep -P $Q -f queue.sh)"
kill -STOP $K 2>/dev/null
for i in $(seq 240); do R=0; for p in $(pgrep -f 'work/tools/(scenes|try).cjs'); do
  { tr '\0' '\n' < /proc/$p/environ | grep -q '^DIR=.work/out/hunt/r30-2$' || ps -o args= -p $p | grep -q 'r30-2/demos'; } 2>/dev/null && case "$(ps -o stat= -p $p)" in Z*|T*) ;; *) R=1;; esac; done
  [ $R = 0 ] && break; sleep 1; done
$D/go.sh "$@"; kill -CONT $K 2>/dev/null
