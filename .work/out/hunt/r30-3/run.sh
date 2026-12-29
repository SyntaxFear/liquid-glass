#!/bin/bash
# run.sh <tsx> <cjs> : stands in the line itself until its turn, and only then begins, with 110 s at most
cd /home/user/liquid-glass; Ln=.work/out/.line; Sl=.work/out/.slots; TK=$(date +%s%3N); T15=$(printf '%015d' $TK); Mk=$Ln/$T15-$$
: > $Mk; trap 'rm -f $Mk' EXIT
free() { for i in 0 1 2 3 4; do [ -e $Sl/$i ] || return 0; kill -0 "$(cat $Sl/$i 2>/dev/null)" 2>/dev/null || return 0; done; return 1; }
first() { for f in $(ls $Ln | sort); do [ "$f" = "$T15-$$" ] && return 0; kill -0 ${f#*-} 2>/dev/null && return 1; done; return 0; }
until first && free; do sleep 0.7; done
rm -f $Mk
export TICKET=$TK DIR=.work/out/hunt/r30-3
timeout 110 node -e "const now=Date.now;Date.now=()=>+process.env.TICKET;const s=require('./.work/tools/scenes.cjs'),b=s.build;s.build=(...a)=>{Date.now=now;return b(...a)};s.run(process.env.TREE||'main','$1'.split(','),require('./.work/out/hunt/r30-3/$2.cjs')).catch((e)=>console.log('END',e.message.slice(0,400)))" 2>&1 | grep -v 'free slot' | cut -c1-${CUT:-600} | (if [ -n "$ALL" ]; then cat; else grep -v '^PASS'; fi) | tail -${TAIL:-60}
echo "exit ${PIPESTATUS[0]}"
