#!/bin/bash
# full.sh <tree> <name>: the full check of a round: build, all standing tests, ten real installs, the comparison with the original. Two rows at a time, about an hour on 4 cores.
W=/home/user/liquid-glass/.work; T=${1:-docs3}; NAME=${2:-r11}; O=$W/out/every; mkdir -p $O; cd /home/user/liquid-glass
say() { printf '%-9s %s\n' "$1" "$2"; }
(cd $W/trees/$T && pnpm build > $W/out/build3.log 2>&1); say build "$(tail -n1 $W/out/build3.log)"
( say copy "$(SITE=1 node $W/tools/copy.cjs $T 2>&1 | tail -1 | cut -c1-160)"; say hooks "$($W/tools/hooks.sh $T | tail -1)"
CHECKER=1 node $W/tools/check.cjs $T all > $O/check.txt 2>&1; say check "$(tail -1 $O/check.txt | cut -c1-160)"
for p in 1 2 3 4 5; do PART=$p node $W/tools/sizes.cjs $T; done > $O/sizes.txt 2>&1; say sizes "$(grep -c 'ALL PASS' $O/sizes.txt) of 5 parts pass"
(cd $W/out/hunt/r7-4; node lab.cjs $T $W/tools/lost.cjs > $O/lost.txt 2>&1); say lost "$(tail -1 $O/lost.txt | cut -c1-160)"; grep "^FAIL" $O/lost.txt | cut -c1-160
node $W/tools/ground.cjs $T > $O/ground.txt 2>&1; say ground "$(tail -1 $O/ground.txt)"
(cd $W/out/hunt/r9-2; PROD=1 SCENES=ways node lab.cjs $T ways.cjs > $O/ways.txt 2>&1); say ways "$(tail -1 $O/ways.txt)"
(cd $W/out/hunt/r9-2; PROD=1 SCENES=found node lab.cjs $T found.cjs > $O/found.txt 2>&1); say found "$(tail -1 $O/found.txt)"
node $W/tools/scenes.cjs $T all > $O/scenes.txt 2>&1; say scenes "$(tail -1 $O/scenes.txt)"; grep '^FAIL' $O/scenes.txt | cut -c1-200
node $W/tools/edges.cjs $T all > $O/edges.txt 2>&1; say edges "$(tail -1 $O/edges.txt)"; grep '^FAIL' $O/edges.txt | cut -c1-200
say props "$(node $W/tools/props.cjs $T | tail -1)"
(cd $W/out/hunt/r9-2; for g in hold,swipe mouse,lines,more; do STEP=18 G=$g PROD=1 SCENES=box node lab.cjs $T carry.cjs; done > $O/carry.txt 2>&1); say carry "$(grep -c 'ALL PASS' $O/carry.txt) of 2 parts pass"
(cd $W/out/hunt/r8-2; node lab.cjs $T s4.cjs > $O/forms.txt 2>&1); say forms "$(tail -1 $O/forms.txt)"
for th in light dark; do for i in 0 1; do node $W/tools/all.cjs $T $NAME $th $i/2 old; done; node $W/tools/diff.cjs old-$th $NAME-$th $W/out/reg/$NAME-$th.png; done > $O/orig.txt 2>&1; say original "$(grep ' vs ' $O/orig.txt | tr '\n' ' ')" ) &
( node $W/tools/typing.cjs $T > $O/typing.txt 2>&1; say typing "$(tail -1 $O/typing.txt | cut -c1-160)"
node $W/tools/taps.cjs $T > $O/taps.txt 2>&1; say taps "$(tail -1 $O/taps.txt | cut -c1-160)"
for p in 0 1 2 3; do PART=$p/4 node $W/tools/scroll.cjs $T; done > $O/scroll.txt 2>&1; say scroll "$(grep -c 'ALL PASS' $O/scroll.txt) of 4 parts pass"
node $W/tools/settings.cjs $T > $O/settings.txt 2>&1; say settings "$(tail -1 $O/settings.txt | cut -c1-160)"
SLOW=1 node $W/tools/scroller.cjs $T > $O/scroller.txt 2>&1; say scroller "$(tail -1 $O/scroller.txt)"; grep '^FAIL' $O/scroller.txt | cut -c1-200
node $W/tools/arriving.cjs $T > $O/arriving.txt 2>&1; say arriving "$(tail -1 $O/arriving.txt | cut -c1-160)"
# (Where the CLI's own site cannot be reached, the files are put in without it.)
curl -sfo /dev/null -m 20 https://ui.shadcn.com/r/colors/neutral.json || export HAND=1
NEXT_TELEMETRY_DISABLED=1 bash $W/tools/install.sh $T > $O/install.txt 2>&1; say "install${HAND:+*}" "$(tail -1 $O/install.txt)" ) &
wait
