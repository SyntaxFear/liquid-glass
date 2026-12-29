#!/bin/bash
# queue.sh <component> …: demos, places, words of each, one after another; log-<component>.txt, ending in DONE
cd "$(dirname "$0")"
for c in "$@"; do { 
while [ -e hold ]; do sleep 1; done; for d in $(node -e "console.log(Object.keys(require('./steps.cjs')['$c']).join(' '))"); do while [ -e hold ]; do sleep 1; done; echo "## demo $d"; C=$c DEMO=$d T=170 ./d.sh; done
[ $c != cookie-consent ] && for s in places words; do while [ -e hold ]; do sleep 1; done; echo "## $s"; C=$c SET=$s T=150 ./run.sh; done
echo DONE; } > log-$c.txt 2>&1; done
