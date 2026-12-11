cd /home/user/liquid-glass/.work/out/m6; W=$1; shift
for t in "$@"; do for i in 0 1 2 3; do W=$W PART=$i/4 timeout 400 node ../../tools/try.cjs $t geo.cjs 2>&1 | grep -v PASS; done; done; node geodiff.cjs geo-main-$W geo-m6-$W
