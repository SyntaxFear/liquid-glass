until [ -f stdone ]; do sleep 3; done
EXTRA=last.tsx timeout 400 node lab.cjs main last.cjs > last.txt 2>&1; echo > ladone
