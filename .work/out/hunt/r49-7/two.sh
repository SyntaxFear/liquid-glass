#!/bin/bash
# two.sh "ENV script built" "ENV script built": both at once, then their words
cd /home/user/liquid-glass/.work/out/hunt/r49-7; i=0; for a in "$@"; do i=$((i+1)); (eval "$(echo "$a" | sed -E 's#^((([A-Z]+=[^ ]+) )*)#\1./run.sh #')" > o$i.txt) & done; wait; for j in $(seq $i); do cat o$j.txt; done
