#!/bin/bash
cd /home/user/liquid-glass; for i in $(seq ${1:-5}); do o=$(timeout 110 node .work/tools/try.cjs main .work/out/hunt/r30-8/sweep2.cjs 2>&1 | grep -v "waiting\|ALL" | cut -c1-300); echo "$(date +%T) $o"; echo "$o" | grep -q "left 0" && break; done
