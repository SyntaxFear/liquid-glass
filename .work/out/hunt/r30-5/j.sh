#!/bin/bash
# j.sh <part>: joins the pictures of a part
cd "$(dirname "$0")/gl"; for F in Page:Popover Dialog:Sheet; do A=${F%:*}; B=${F#*:}; python3 ../stack.py $1-$A$B.png $(ls $1-light-$A.png $1-dark-$A.png $1-light-$A-plain.png $1-light-$B.png $1-dark-$B.png $1-light-$B-plain.png 2>/dev/null); done
