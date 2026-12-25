cd "$(dirname "$0")"
for m in ${MODES:-dark-desk light-phone dark-phone light-desk}; do for t in ${TREES:-main before}; do for k in $(seq 60); do o=$(MODE=$m flock one.lock timeout 110 node walk.cjs $t 2>&1); echo "$t $o"; echo "$o" | grep -q finished && break; sleep 1; done; done; done; echo LOOPDONE
