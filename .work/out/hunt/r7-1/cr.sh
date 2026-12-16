EXTRA=../r7-1/cr.tsx timeout 100 node lab.cjs fx cr.cjs
for t in before old; do sed "s/for (const then of/for (const then of/" sw.cjs > /dev/null; EXTRA=../r7-1/sw.tsx timeout 200 node lab.cjs $t sw.cjs | grep -E "flick 26|no tap|FAIL"; done
SSR=1 EXTRA=../r7-1/none.tsx timeout 400 node lab.cjs main hyd.cjs
