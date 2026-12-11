cd /home/user/liquid-glass
for s in s2 s3; do timeout 900 node .work/tools/try.cjs jf .work/out/jf/$s.cjs > .work/out/jf/$s.log 2>&1; done
