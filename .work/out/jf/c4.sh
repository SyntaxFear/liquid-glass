while pgrep -f chain.s[h] >/dev/null; do sleep 1; done; timeout 900 node .work/tools/try.cjs jf .work/out/jf/s4.cjs > .work/out/jf/s4.log 2>&1
