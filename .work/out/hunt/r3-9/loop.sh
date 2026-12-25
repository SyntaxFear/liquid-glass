cd /home/user/liquid-glass/.work/out/hunt/r3-9
q="$1"; export OUT=$PWD/$2
while [ -n "$q" ]; do while [ -e PAUSE ]; do sleep 2; done; b=$(echo $q | tr ' ' '\n' | head -10 | paste -sd,); q=$(echo $q | tr ' ' '\n' | tail -n +11 | tr '\n' ' ')
IDS=$b MAX=${MAX:-6} timeout 110 node /home/user/liquid-glass/.work/tools/try.cjs ${TREE:-main} ${S:-auto2.cjs} > run.txt 2>&1; l=$(grep LEFT run.txt | cut -c6- | tr ',' ' '); grep FAIL run.txt >> $OUT; q="$l $q"; q=$(echo $q); done; echo DONE >> $OUT
