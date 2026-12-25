cd /home/user/liquid-glass/.work/out/hunt/r7-1; export EXTRA=../r7-1/none.tsx
for w in 390 900; do for t in b6 main; do for p in 0 1 2 3 4; do o=$PWD/m-$t-$w-$p.json; [ -f $o ] && continue; while [ -f pause ]; do sleep 1; done; touch busy; W=$w PART=$p/5 OUT=$o timeout 400 node lab.cjs $t cmp.cjs; rm -f busy; done; done; done; echo DONE
