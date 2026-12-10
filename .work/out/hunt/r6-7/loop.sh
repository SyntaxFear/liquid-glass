#!/bin/bash
# loop.sh <ids file> <out>: until every id is in the file
cd "$(dirname "$0")"
for k in $(seq 1 30); do
 L=$(python3 - "$1" "$2" <<'P'
import sys,json,os
i=[x.strip() for x in open(sys.argv[1]) if x.strip()]
d=set()
if os.path.exists(sys.argv[2]):
    d={json.loads(l)['id'] for l in open(sys.argv[2])}
print(','.join([x for x in i if x not in d][:70]))
P
)
 [ -z "$L" ] && break
 IDS=$L OUT=$PWD/$2 LIMIT=${LIM:-330000} timeout 1200 node run.cjs main sweep.cjs
done; echo DONE
