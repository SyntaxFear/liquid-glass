P=/tmp/claude-0/s/327986534439/scratchpad/p
timeout 110 node theme.cjs $P/vite2p/dist patched; timeout 110 node theme.cjs $P/vite2/dist now
for x in "shadcn dark" "own dark" "nopre dark" "reset light" "own light"; do set -- $x; for g in 0 1 2 3; do timeout 110 node shoot.cjs $P/vite2/dist $1 $2 $g; done; done
for g in 0 1 2 3; do timeout 110 node shoot.cjs $P/vite2/dist-c ref light $g compiler; done
for g in 0 1 2 3; do timeout 110 node shoot.cjs $P/old19/dist ref light $g old19; done
echo DONE
