cd /home/user/liquid-glass/.work/out/hunt/10
for TH in ${THS:-light dark}; do export TH
for k in $(seq 1 14); do
IDS=$(for f in /home/user/liquid-glass/src/docs/demos/*.tsx; do b=$(basename $f .tsx); [ -f pics-$TH/$b.png ] || echo -n "$b "; done); [ -z "$IDS" ] && break
export IDS; timeout 600 node /home/user/liquid-glass/.work/tools/try.cjs main $PWD/pics.cjs; ls pics-$TH | wc -l
done; done
