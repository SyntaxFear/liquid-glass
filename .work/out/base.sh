cd /home/user/liquid-glass
for th in light dark; do for i in 0 1 2; do node .work/tools/all.cjs old old $th $i/3 > .work/out/old-$th-$i.log 2>&1; done; done
