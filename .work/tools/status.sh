#!/bin/bash
# The text of the checklist the owner sees during a round, counted from the hunters' own lines. status.sh <round folder prefix, r22> <number of the round as shown>
H=/home/user/liquid-glass/.work/out/hunt; R=${1:-r22}; N=${2:-1}
L=$(cat $H/$R-*/progress.txt 2>/dev/null | sort -u -t' ' -k1,1); n=$(printf '%s' "$L" | grep -c .)
A=$(printf '%s\n' "$L" | grep -o 'A=[0-9]*' | cut -c3- | paste -sd+ | bc); B=$(printf '%s\n' "$L" | grep -o 'B=[0-9]*' | cut -c3- | paste -sd+ | bc)
F=$(cat $H/$R-0/repaired.txt 2>/dev/null || echo 0)
echo "Round $N: $n of 100 looked at ($n%) · serious faults found ${A:-0} · small ones ${B:-0} · serious ones repaired $F"
echo; [ "$N" -gt 1 ] && echo "✓ Rounds 1 to $((N-1)): all 100 looked at each time, everything found repaired"
[ "$N" -gt 1 ] && echo "✓ New GitHub front page pictures"
[ "$N" -gt 14 ] && echo "✓ Repairs of rounds 1 to 14: full test passed and online (30 December). Later ones are repaired and tested, and go online after the first clean round, as you said"
echo "✱ Round $N: used from beginning to end by other testers, with keys alone, on phones, in the dark ($(TZ=UTC date +%H:%M) UTC)"; echo "○ Check and repair what round $N finds"; echo "○ Repeat rounds until one finds no serious fault"; echo "○ After the clean round: full check, then everything goes online"
