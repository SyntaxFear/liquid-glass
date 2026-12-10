until [ -f swdone ]; do sleep 3; done
for t in main before; do PROD=1 EXTRA=board.tsx timeout 400 node lab.cjs $t sticky.cjs > sticky-$t.txt 2>&1; done; echo > stdone
