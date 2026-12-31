#!/bin/bash
# run.sh <script.cjs name> : builds g.tsx (with scn.tsx beside) and runs that script
cd /home/user/liquid-glass; D=.work/out/hunt/r49-4
R=$D/.r/$1; mkdir -p $R; cp $D/g.tsx $R/g.tsx; cat $D/g.tsx > $R/g.tsx; cp $D/scn.tsx $R/scn.tsx
echo "module.exports=(x)=>require('/home/user/liquid-glass/$D/$1.cjs')(x)" > $R/g.cjs; echo "module.exports=()=>{}" > $R/scn.cjs
DIR=$R PROD=${PROD-1} WAIT=20000 timeout ${T:-98} node .work/tools/scenes.cjs main g scn 2>&1 | grep -v '^$' | grep -v "^    at \|node:" | cut -c1-700 | head -${H:-120}
