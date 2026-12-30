#!/bin/bash
# q.sh <log>: takes the first line of todo.txt until it is empty; "ENV… slug"
cd /home/user/liquid-glass/.work/out/hunt/r39-7; L=$1
while j=$(head -1 todo.txt); [ -n "$j" ]; do sed -i 1d todo.txt; echo "### $j" >> $L; env $(echo "$j" | sed 's/ *[^ ]*$//') ./go.sh ${j##* } >> $L; done; echo END >> $L
