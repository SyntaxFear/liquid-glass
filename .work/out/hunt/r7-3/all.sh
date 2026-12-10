P=/tmp/claude-0/s/327986534439/scratchpad/p/vite2
while pgrep -f "shoot.cjs.*media dark" >/dev/null; do sleep 1; done
for x in "ref light" "media dark" "shadcn dark" "own light" "own dark" "nopre light" "nopre dark" "reset dark"; do set -- $x; for g in 0 1 2 3; do timeout 110 node shoot.cjs $P/dist $1 $2 $g; done; done
timeout 110 node shoot.cjs $P/dist ref dark 3
for g in 0 1 2 3; do timeout 110 node shoot.cjs $P/dist-c ref dark $g compiler; done
echo DONE
