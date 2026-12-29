cd /home/user/liquid-glass; D=.work/out/hunt/r25-5
while kill -0 23586 2>/dev/null; do sleep 1; done
pr() { ONLY=$1 DIR=$D timeout 170 node .work/tools/scenes.cjs main prog > $D/pr-$2.txt 2>&1; }
de() { ONLY=$1 timeout 280 node .work/tools/try.cjs main $D/d2.cjs > $D/de-$1.txt 2>&1; }
pr month,pricing,xy,hotspot,radar,onboarding 1; pr transfer,leader,island,map,address,follow,keypad,spot 2
C=island,map,address,follow,keypad,spot DIR=$D timeout 590 node .work/tools/scenes.cjs main lab > $D/pl3.txt 2>&1
de xy; de hotspot; de radar; de onboarding; de transfer; echo done > $D/q.done
