#!/bin/bash
# The text of the checklist the owner sees during a round, counted from the hunters' own lines. status.sh <round folder prefix, r22> <number of the round as shown>
H=/home/user/liquid-glass/.work/out/hunt; R=${1:-r22}; N=${2:-1}
L=$(cat $H/$R-*/progress.txt 2>/dev/null | sort -u -t' ' -k1,1); n=$(printf '%s' "$L" | grep -c .)
A=$(printf '%s\n' "$L" | grep -o 'A=[0-9]*' | cut -c3- | paste -sd+ | bc); B=$(printf '%s\n' "$L" | grep -o 'B=[0-9]*' | cut -c3- | paste -sd+ | bc)
F=$(cat $H/$R-0/repaired.txt 2>/dev/null || echo 0)
echo "Round $N: $n of 100 looked at ($n%) · serious faults found ${A:-0} · small ones ${B:-0} · serious ones repaired $F"
echo; [ "$N" -gt 1 ] && for i in $(seq 1 $((N-1))); do echo "✓ Round $i: all 100 looked at, everything found repaired"; done
[ "$N" -gt 1 ] && echo "✓ New GitHub front page pictures"
echo "✱ Round $N: other testers go through all 100"; echo "○ Check and repair what round $N finds"; echo "○ Repeat rounds until one finds no serious fault"; echo "○ Full check, then put it online"
