#!/bin/bash
# pics.sh <file> <scenes>: each in light and dark with real glass, on one sheet
cd /home/user/liquid-glass/.work/out/hunt/r34-3; cp $1.cjs /tmp/r343-keep.cjs; cp $1.tsx pic_$1.tsx; cp pics.cjs pic_$1.cjs; sed -i "s#'\./hfs'#'./hfs'#" pic_$1.tsx; cd /home/user/liquid-glass
S=$(echo $2 | sed "s#[^,]*#pic_$1/&#g") HOVER=1 DIR=.work/out/hunt/r34-3 timeout 100 node .work/tools/scenes.cjs main pic_$1 2>&1 | grep -vE "^PASS|ALL PASS|^—" | head -5
cd .work/out/hunt/r34-3; montage p-*.png -tile 4x -geometry 620x+4+4 sheet.png; rm -f p-*.png pic_$1.*; ls -la sheet.png
