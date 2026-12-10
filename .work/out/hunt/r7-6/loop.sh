# bash loop.sh : all four ways, both trees, one browser at a time
cd "$(dirname "$0")"
for m in dark-desk light-phone dark-phone light-desk; do for t in main before; do for k in $(seq 40); do o=$(MODE=$m timeout 110 node walk.cjs $t 2>&1); echo "$t $o"; echo "$o" | grep -q finished && break; done; done; done; echo LOOPDONE
