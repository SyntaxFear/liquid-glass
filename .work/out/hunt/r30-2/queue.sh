#!/bin/bash
# queue.sh <slug...>: every frame of each, one run after the other
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r30-2
for s in "$@"; do for set in "0 light Page,Popover,Dialog,Sheet a" "0 dark Page,Popover,Dialog,Sheet a" "1 light Page,Popover a" "1 light Dialog,Sheet b" "1 dark Page,Popover a" "1 dark Dialog,Sheet b"; do set -- $set
[ -f $DIR/sheet-$s-$2$1$4.png ] && continue
cp $DIR/pics.cjs $DIR/fr.cjs; { echo "== $s $set"; ONLY=$s GL=$1 THEMES=$2 FRAMES=$3 TAG=$4 COLS=8 CELL=250 timeout 110 node .work/tools/scenes.cjs main fr; echo "exit $?"; } >> $DIR/q-$s.txt 2>&1; done; echo done >> $DIR/q-$s.txt; done
