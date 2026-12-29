cd /home/user/liquid-glass; D=.work/out/hunt/r25-5
cp $D/fin.cjs $D/isle.cjs
DIR=$D timeout 110 node .work/tools/scenes.cjs main isle > $D/fin0.txt 2>&1
PATCH=$D/patches.cjs DIR=$D timeout 110 node .work/tools/scenes.cjs main isle > $D/fin1.txt 2>&1
cp $D/lab.cjs $D/lab-places.cjs; cp $D/open.cjs $D/lab.cjs; DIR=$D timeout 400 node .work/tools/scenes.cjs main lab > $D/open.txt 2>&1; cp $D/lab-places.cjs $D/lab.cjs; echo done > $D/q3.done
