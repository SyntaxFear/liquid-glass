for a in $(seq 0 12 228); do timeout 200 node /home/user/liquid-glass/.work/out/hunt/r27-8/sweep.cjs $a $((a+12)); echo "== $a $?"; done
