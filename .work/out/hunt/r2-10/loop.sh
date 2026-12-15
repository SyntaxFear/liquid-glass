m=$1; i=${2:-0}
while :; do o=$(timeout 150 node pics.cjs $m $i); echo "$o" ; n=$(echo "$o"|sed -n 's/^left from \([0-9]*\).*/\1/p'); [ -z "$n" ] && n=$((i+3)); [ $n -ge 124 ] && break; i=$n; done
