cd $(dirname $0)
for t in main before; do T=$t EXTRA=fix.tsx timeout 500 node lab.cjs $t $PWD/three.cjs; done > three.txt 2>&1
