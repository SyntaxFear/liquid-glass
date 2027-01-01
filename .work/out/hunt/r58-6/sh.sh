#!/bin/bash
# sh.sh <prefix> <scale> <cols> : all pictures of it in one
cd /home/user/liquid-glass/.work/out/hunt/r58-6/pic; python3 ../sheet.py ../$1-sheet.png $2 $3 $(ls -v $1-*.png); rm -f $1-*.png
