#!/bin/bash
cd /home/user/liquid-glass; for d in "$@"; do D=$d flock /tmp/r30-4.lock timeout 110 node .work/tools/try.cjs main .work/out/hunt/r30-4/demos.cjs 2>&1 | grep -E '^(PASS|FAIL)' | cut -c1-300; done
