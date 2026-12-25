cd "$(dirname "$0")"
for M in dark-desk,light-desk dark-phone,light-phone; do for t in r7 main; do
 for i in $(seq 1 60); do while [ -e PAUSE ]; do sleep 2; done; o=$(MODE=$M timeout 120 node walk.cjs $t 2>&1); echo "$t $o"; [ "$(echo "$o"|grep -c finished)" = 2 ] && break; done; done; done; echo ALLDONE
