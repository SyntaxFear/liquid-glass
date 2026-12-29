#!/bin/bash
# solo.sh <command…>: holds my own queue between two runs, runs one thing, lets the queue go on
cd "$(dirname "$0")"; A=$(pgrep -f '^/bin/bash ./all.sh$' | while read p; do [ "$(readlink /proc/$p/cwd)" = "$PWD" ] && echo $p; done | head -1)
P=; if [ -n "$A" ]; then C=$(pgrep -P $A | head -1); C2=$(pgrep -P $C -x comp.sh); P=${C2:-$C}; kill -STOP $P; while [ -n "$(ps -o stat= --ppid $P | grep -v Z)" ]; do sleep 2; done; fi
"$@"; [ -n "$P" ] && kill -CONT $P
