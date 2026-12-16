cd "$(dirname "$0")"
for i in $(seq 1 60); do while [ -e PAUSE ]; do sleep 2; done; o=$(MODE=dark-desk,light-desk timeout 120 node walk.cjs main 2>&1); echo "$o"; [ "$(echo "$o"|grep -c finished)" = 2 ] && break; done; echo ALLDONE
