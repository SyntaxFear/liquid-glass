cd /home/user/liquid-glass/.work/out/hunt/r11b-4
for i in $(seq 1 60); do o=$(ONLY=$(cat left.txt) REUSE=1 flock lock timeout 170 node lab.cjs auto2.cjs 2>&1); echo "$o"; echo "-- run $i $(date +%T)"; echo "$o" | grep -q 'ALL DONE' && break; done
