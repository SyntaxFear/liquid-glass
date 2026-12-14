cd /home/user/liquid-glass; O=.work/out/g2
for t in g2base g2; do export T=$t; BARS=1 timeout 110 node .work/tools/try.cjs $t $O/ev93.cjs; BARS=1 WAYS=fade IDS=glass-accordion-basic,glass-tree-view-basic,glass-tabs-basic H=1300 timeout 110 node .work/tools/try.cjs $t $O/theme.cjs; done
mv $O/R9.3-g2base.png $O/R9.3-before.png; mv $O/R9.3-g2.png $O/R9.3-after.png
cd .work/trees/g2; node_modules/.bin/tsc --noEmit; node ../../tools/consistent.cjs g2 > ../../out/g2/cons-g2.txt 2>&1; node ../../tools/consistent.cjs g2base > ../../out/g2/cons-base.txt 2>&1; diff ../../out/g2/cons-base.txt ../../out/g2/cons-g2.txt && echo cons same
CHECKER=1 node ../../tools/check.cjs g2 lightbox aspect-ratio knob color-picker audio-player stepper progress-circle attachment
git status --short; echo DONE
