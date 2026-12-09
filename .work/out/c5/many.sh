#!/bin/bash
# many.sh <tree>: the whole table of one tree, one run after the other
cd /home/user/liquid-glass/.work/out/c5; for ph in 0 1; do for s in 1 6; do for m in browser none; do ./one.sh $1 $ph $s $m; done; done; done; echo done > $1.done
