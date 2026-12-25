while pgrep -f "q2.sh" >/dev/null; do sleep 2; done
timeout 1500 node lab.cjs main pile2.cjs > pile2.txt 2>&1
T=MENU,DROP,POP,CONF2,SEL,row G=tap,dbl,slowdbl,slide,long GL=1 timeout 1800 node lab.cjs main touch.cjs > touchgl.txt 2>&1
echo done > q3.done
