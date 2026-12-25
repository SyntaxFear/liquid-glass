export BARS=1
for t in main w5; do O=$1 timeout 110 node keep.cjs $t pics.cjs 2>&1 | grep -v "^R[45].* [0-9]*$"; done
