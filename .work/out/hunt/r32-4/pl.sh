cd /home/user/liquid-glass; export DIR=.work/out/hunt/r32-4
AT=$1 timeout 110 node .work/tools/scenes.cjs main place 2>&1 | grep -v ^PASS | cut -c1-700
cd $DIR; for a in ${1//,/ }; do python3 sheet.py s-${SFX}$a.png 480 4 pl-$a-*.png; done; rm -f pl-*.png
