i=${2:-0}; while :; do o=$(timeout 170 node h10walk.cjs $1 $i); echo "$o"; n=$(echo "$o"|sed -n 's/^next \([0-9]*\).*/\1/p'); [ -z "$n" ] && n=$((i+4)); [ $n -ge 120 ] && break; i=$n; done
