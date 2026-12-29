#!/bin/bash
cd /home/user/liquid-glass; H=.work/out/hunt/r25-2; rm -f $H/[0-9]*.png
ONLY=$2 timeout ${TO:-110} node .work/tools/try.cjs main $H/$1 2>&1 | cut -c1-${W:-700} | head -${H2:-90}
cd $H; ls [0-9]*.png >/dev/null 2>&1 && python3 -I pics.py sheet.png $(ls -tr [0-9]*.png) && rm -f [0-9]*.png
