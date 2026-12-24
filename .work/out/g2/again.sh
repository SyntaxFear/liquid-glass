cd /home/user/liquid-glass; O=.work/out/g2
mkdir -p $O/first; mv $O/rest/*color-picker* $O/rest/*range-slider-light-* $O/first/
for t in g2base g2; do export T=$t
 IDS=glass-color-picker-panel TH=light HOLD='[data-glass-pick][data-disabled]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=range-slider TH=light HOLD='[data-slot=slider-thumb]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 BARS=1 timeout 110 node .work/tools/try.cjs $t $O/ev93.cjs
 timeout 110 node .work/tools/try.cjs $t $O/cost.cjs
 WS=390 IDS=glass-audio-player-card,glass-stepper-vertical,glass-progress-circle-basic timeout 110 node .work/tools/try.cjs $t $O/wide.cjs
 BARS=1 WAYS=fade IDS=glass-input-basic,glass-button-clear SHOT=/home/user/liquid-glass/$O/R9.1-$t.png H=760 timeout 110 node .work/tools/try.cjs $t $O/theme.cjs
done
for f in $O/rest/g2base-*color-picker* $O/rest/g2base-range-slider-light-*; do g=${f/g2base-/g2-}; python3 $O/diff.py $f $g ; echo "  base against base"; python3 $O/diff.py $f ${f/rest/first}; done
echo DONE
