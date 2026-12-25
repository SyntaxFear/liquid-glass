cd /home/user/liquid-glass/.work/out/s6
node ../hunt/r6-1/lab.cjs main row.cjs > row-main.txt 2>&1
node ../hunt/r6-1/lab.cjs s6 row.cjs > row-s6.txt 2>&1
for a in 0 1 2; do for t in main s6; do PART=$a/3 node ../../tools/try.cjs $t demos.cjs > d-$t-$a.txt 2>&1; done; done
node cmpd.cjs > cmpd.txt
