cd "$(dirname "$0")"
for t in main before; do for m in dark-desk,light-desk dark-phone,light-phone; do for k in $(seq 20); do o=$(MODE=$m flock one.lock timeout 110 node walkng.cjs $t 2>&1| grep -v "renderer unav"); echo "$t $o"; [ $(echo "$o" | grep -c finished) = 2 ] && break; sleep 1; done; done; done; echo LOOPDONE
