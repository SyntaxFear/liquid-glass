until [ -f alldone ]; do sleep 5; done
W=dt EXTRA=board.tsx timeout 500 node lab.cjs main board.cjs > dt.txt 2>&1; echo > dtdone
