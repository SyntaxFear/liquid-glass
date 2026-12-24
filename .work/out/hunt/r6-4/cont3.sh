until [ -f ev2done ]; do sleep 3; done
EXTRA=items.tsx timeout 500 node lab.cjs main swipe.cjs > swipe.txt 2>&1; echo > swdone
