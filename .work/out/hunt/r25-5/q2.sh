cd /home/user/liquid-glass; D=.work/out/hunt/r25-5
while [ ! -f $D/q.done ]; do sleep 1; done; bash $D/q3.sh
timeout 200 node .work/tools/try.cjs main $D/d3.cjs > $D/de-3.txt 2>&1
for x in leader island map address follow keypad spot; do ONLY=$x timeout 280 node .work/tools/try.cjs main $D/d4.cjs > $D/de-$x.txt 2>&1; done; echo done > $D/q2.done
