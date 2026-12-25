while pgrep -f "lbtap2.cjs|dbl.cjs" >/dev/null; do sleep 2; done
for s in "$@"; do timeout 1500 node lab.cjs main $s.cjs > $s.txt 2>&1; done; echo done > q.done
