cd "$(dirname "$0")"
for t in before main; do for k in $(seq 60); do o=$(MODE=light-phone,dark-phone,light-desk flock one.lock timeout 115 node walk.cjs $t 2>&1); echo "$t $o"; [ $(echo "$o" | grep -c finished) = 3 ] && break; sleep 1; done; done; echo LOOPDONE
