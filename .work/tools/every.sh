#!/bin/bash
# every.sh <tree>: all standing tests one after another on one tree, a line each; whole logs in .work/out/every/
T=$1; W=/home/user/liquid-glass/.work; O=$W/out/every; mkdir -p $O; cd /home/user/liquid-glass
say() { printf '%-9s %s\n' "$1" "$2"; }
say hooks "$($W/tools/hooks.sh $T | tail -1)"
CHECKER=1 node $W/tools/check.cjs $T all > $O/check.txt 2>&1; say check "$(tail -1 $O/check.txt | cut -c1-160)"
for p in 1 2 3 4 5; do PART=$p node $W/tools/sizes.cjs $T; done > $O/sizes.txt 2>&1; say sizes "$(grep -c 'ALL PASS' $O/sizes.txt) of 5 parts pass"
node $W/tools/typing.cjs $T > $O/typing.txt 2>&1; say typing "$(tail -1 $O/typing.txt | cut -c1-160)"
node $W/tools/taps.cjs $T > $O/taps.txt 2>&1; say taps "$(tail -1 $O/taps.txt | cut -c1-160)"
for p in 0 1 2 3; do PART=$p/4 node $W/tools/scroll.cjs $T; done > $O/scroll.txt 2>&1; say scroll "$(grep -c 'ALL PASS' $O/scroll.txt) of 4 parts pass"; grep '^FAIL' $O/scroll.txt | head -5 | cut -c1-200
node $W/tools/settings.cjs $T > $O/settings.txt 2>&1; say settings "$(tail -1 $O/settings.txt | cut -c1-160)"; grep '^FAIL' $O/settings.txt | head -5 | cut -c1-160
SLOW=1 node $W/tools/scroller.cjs $T > $O/scroller.txt 2>&1; say scroller "$(tail -1 $O/scroller.txt | cut -c1-160)"; grep '^FAIL' $O/scroller.txt | head -5 | cut -c1-200
node $W/tools/arriving.cjs $T > $O/arriving.txt 2>&1; say arriving "$(tail -1 $O/arriving.txt | cut -c1-160)"
(cd $W/out/hunt/r7-4; node lab.cjs $T $W/tools/lost.cjs > $O/lost.txt 2>&1); say lost "$(tail -1 $O/lost.txt | cut -c1-160)"; grep "^FAIL" $O/lost.txt | head -5 | cut -c1-160
(cd $W/out/hunt/r8-2; node lab.cjs $T s4.cjs > $O/forms.txt 2>&1); say forms "$(tail -1 $O/forms.txt | cut -c1-160)"; grep "^FAIL" $O/forms.txt | head -5 | cut -c1-160
node $W/tools/ground.cjs $T > $O/ground.txt 2>&1; say ground "$(tail -1 $O/ground.txt | cut -c1-160)"; grep '^FAIL' $O/ground.txt | head -5 | cut -c1-160
(cd $W/out/hunt/r9-2; PROD=1 SCENES=ways node lab.cjs $T ways.cjs > $O/ways.txt 2>&1); say ways "$(tail -1 $O/ways.txt)"; grep '^FAIL' $O/ways.txt | cut -c1-160
