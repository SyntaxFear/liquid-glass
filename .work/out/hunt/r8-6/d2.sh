cd "$(dirname "$0")"; while pgrep -f "^node walk.cjs" >/dev/null; do sleep 1; done
for i in 1 2 3 4 5 6; do o=$(timeout 125 node dom.cjs r7 main); echo "$o"; echo "$o" | grep -q '^1304 of' && break; done; echo DOMDONE
