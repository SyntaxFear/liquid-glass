cd "$(dirname "$0")"
for w in $1; do for s in $2; do W=$w S=$s T=${3:-light,dark} timeout 110 node keep.cjs shot.cjs 2>&1 | grep -v "waiting for\|ALL PASS"; done; done
