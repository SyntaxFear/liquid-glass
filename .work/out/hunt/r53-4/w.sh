#!/bin/bash
# w.sh <name> <sheet> <cols> <width> <picture prefix> : runs it, sheet of the pictures it made
cd /home/user/liquid-glass/.work/out/hunt/r53-4; touch .t.$2; sleep 0.1; ./run.sh $1 2>&1 | cut -c1-${CUT:-330} | grep -v "free slot"
L=(); for i in $(seq 1 40); do [ $5$i.png -nt .t.$2 ] && L+=($5$i); done; [ ${#L[@]} -gt 0 ] && python3 sheet.py $2 $3 $4 ${L[@]}; rm .t.$2
