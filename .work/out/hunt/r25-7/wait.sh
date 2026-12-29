#!/bin/bash
# wait.sh <component> [seconds]: until its log ends in DONE
cd "$(dirname "$0")"; for i in $(seq ${2:-112}); do [ "$(tail -1 log-$1.txt 2>/dev/null)" = DONE ] && break; sleep 1; done; grep -v "2m\|^$\|waiting for a free" log-$1.txt | cut -c1-1300
