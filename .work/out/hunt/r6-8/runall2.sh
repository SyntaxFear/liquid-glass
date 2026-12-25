# runall.sh mode [only]
i=${2:-0}; while :; do o=$(timeout 600 node steps2.cjs $1 $i $ONLY 2>&1); echo "$o"; n=$(echo "$o"|sed -n 's/^next \([0-9]*\) .*/\1/p'); t=$(echo "$o"|sed -n 's/^next [0-9]* \([0-9]*\).*/\1/p'); [ -z "$n" ] && n=$((i+1)); [ $n -ge ${t:-117} ] && break; i=$n; done; echo FIN
