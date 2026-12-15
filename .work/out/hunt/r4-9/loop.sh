cd "$(dirname "$0")"; left="$1"; out=$2; : > $out
while [ -n "$left" ]; do IDS="$left" timeout 170 node run.cjs main fs.cjs > .r 2>&1; grep -v "^LEFT\|waiting" .r >> $out; new=$(grep "^LEFT" .r | cut -d' ' -f2); [ "$new" = "$left" ] && break; grep -q "^LEFT" .r || { echo BROKE >> $out; tail -3 .r >> $out; break; }; left="$new"; done; echo DONE >> $out
