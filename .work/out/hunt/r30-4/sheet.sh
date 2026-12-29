#!/bin/bash
# sheet.sh out a b c ...: demos beside each other, small
cd /home/user/liquid-glass/.work/out/hunt/r30-4/pics; o=$1; shift; f=(); for d in "$@"; do f+=("$d.png"); done
montage "${f[@]}" -resize 900x -geometry +6+6 -tile 2x "$o.png"
