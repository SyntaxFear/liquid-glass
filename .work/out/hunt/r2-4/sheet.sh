#!/bin/bash
# sheet.sh out cols width files
o=$1;c=$2;w=$3;shift 3; montage -label '%f' "$@" -tile ${c}x -geometry ${w}x+4+4 -background '#c0c' $o
