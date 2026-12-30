#!/bin/bash
# go.sh "<steps>": env TH T NG; log to file, prints it
cd /home/user/liquid-glass; export DIR=${DIR:-.work/out/hunt/r39-1}; S="$1" timeout 105 node .work/tools/scenes.cjs main ${2:-scr} > /tmp/p39-1/go.log 2>&1; cut -c1-600 /tmp/p39-1/go.log; echo "took $SECONDS s"
