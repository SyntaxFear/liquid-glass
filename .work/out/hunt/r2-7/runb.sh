cd /home/user/liquid-glass/.work/out/hunt/r2-7; f=$1
(timeout 900 node try.cjs before $f.cjs > $f-b.log 2>&1; echo "done $?" >> $f-b.log) &
for i in $(seq ${2:-108}); do grep -q '^done' $f-b.log 2>/dev/null && break; sleep 1; done; cat $f-b.log
