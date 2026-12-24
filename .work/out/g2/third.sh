cd /home/user/liquid-glass; O=.work/out/g2; rm -rf $O/first; mkdir $O/first
for t in g2base g2 g2base2 g2_2; do case $t in g2base*) tr=g2base;; *) tr=g2;; esac
 T=$t W=5000 IDS=glass-color-picker-panel TH=light HOLD='[data-glass-pick][data-disabled]' timeout 110 node .work/tools/try.cjs $tr $O/rest.cjs; done
for k in held dragged letgo key; do for t in g2 g2base2 g2_2; do echo $t; python3 $O/diff.py $O/rest/g2base-glass-color-picker-panel-light-$k.png $O/rest/$t-glass-color-picker-panel-light-$k.png; done; done
export T=g2
timeout 110 node .work/tools/try.cjs g2 $O/cost.cjs
BARS=1 WAYS=fade,all IDS=glass-input-basic,glass-button-clear SHOT=/home/user/liquid-glass/$O/R9.1-%.png H=760 timeout 110 node .work/tools/try.cjs g2 $O/theme.cjs
BARS=1 WAYS=fade IDS=glass-accordion-basic,glass-tree-view-basic,glass-tabs H=1200 timeout 110 node .work/tools/try.cjs g2 $O/theme.cjs
BARS=1 timeout 110 node .work/tools/try.cjs g2 $O/light.cjs
echo DONE
