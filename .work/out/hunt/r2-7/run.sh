cd /home/user/liquid-glass/.work/out/hunt/r2-7; f=$1; rm -f $f.log
(timeout 900 node try.cjs main $f.cjs > $f.log 2>&1; echo "done $?" >> $f.log) &
for i in $(seq ${2:-108}); do grep -q '^done' $f.log 2>/dev/null && break; sleep 1; done; cat $f.log
