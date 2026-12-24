cd /home/user/liquid-glass; O=.work/out/g2
while pgrep -f g2/wide.cjs >/dev/null; do sleep 2; done
for t in g2base g2; do export T=$t
 IDS=switch HOLD='[role=switch]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=range-slider HOLD='[data-slot=slider-thumb]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=checkbox HOLD='[role=checkbox]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=radio-group HOLD='[role=radio]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=glass-knob-basic HOLD='[data-slot=slider]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=glass-color-picker-panel HOLD='[data-glass-pick][data-disabled]' timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=glass-audio-player-card,glass-audio-player-basic timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=progress,glass-progress-circle-rings,glass-progress-circle-basic timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=glass-stepper-basic,glass-stepper-vertical,glass-choice-card-basic timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 IDS=switch,progress,range-slider,glass-knob-basic,glass-stepper-basic TH=light DIR=rtl timeout 110 node .work/tools/try.cjs $t $O/rest.cjs
 BARS=1 timeout 110 node .work/tools/try.cjs $t $O/light.cjs
done
for f in $O/rest/g2base-*; do python3 $O/diff.py $f ${f/g2base-/g2-}; done
echo DONE
