#!/bin/bash
# wait.sh <slug> : until its pictures are all there (at most 9.5 minutes), then what failed, and the joined sheets
cd /home/user/liquid-glass/.work/out/hunt/r30-2
for i in $(seq 57); do [ "$(tail -1 d-$1.txt 2>/dev/null)" = done ] && break; sleep 10; done
grep -A7 -E '^FAIL' q-$1.txt d-$1.txt | cut -c1-330; grep -hE '^exit' q-$1.txt d-$1.txt | tr '\n' ' '; tail -1 d-$1.txt; [ "$(tail -1 d-$1.txt 2>/dev/null)" = done ] && { [ -f all-$1-light.png ] || ./look.sh $1; }
