until [ -f dtdone ]; do sleep 3; done
EXTRA=cal.tsx timeout 500 node lab.cjs main ev2.cjs > ev2.txt 2>&1; echo > ev2done
