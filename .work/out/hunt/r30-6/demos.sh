#!/bin/bash
# demos.sh <out> <demo:theme ...>: three demos a run, in real glass
cd /home/user/liquid-glass; D=.work/out/hunt/r30-6; o=$1; shift; n=0
while [ $# -gt 0 ]; do T="${@:1:3}"; flock .work/out/hunt/r30-6/.lock timeout 110 node .work/tools/eye.cjs main $D/$o-$n.png 3 640 $T 2>&1 | grep -E "FAIL|Error|Termin"; n=$((n+1)); shift $(( $#<3?$#:3 )); done; echo $o done
