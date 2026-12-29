cd /home/user/liquid-glass; H=.work/out/hunt/r30-7
while ! grep -q '^END2' $H/long.log; do sleep 3; done
cp $H/nest.tsx $H/slide.tsx
sed 's#nest/Frame#slide/Frame#' -i $H/slide.cjs
DIR=$H timeout 110 node .work/tools/scenes.cjs main slide 2>&1 | grep -v waiting
for W in dock controls hot scan; do echo "== nest $W"; for F in Page,Popover Dialog,Sheet; do W=$W FR=$F DIR=$H timeout 110 node .work/tools/scenes.cjs main nest 2>&1 | grep -v "waiting\|nests forms"; done; done; echo END3
