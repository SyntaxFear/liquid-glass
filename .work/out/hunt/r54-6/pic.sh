#!/bin/bash
# pic.sh <prefix> <cols> [height] : one sheet of the numbered pictures
cd /home/user/liquid-glass/.work/out/hunt/r54-6; python3 -I sheet.py s_$1 $2 $(ls $1[0-9]*.png | sort -V | sed 's/.png//'); rm -f $1[0-9]*.png
