while pgrep -f "q.sh pile" >/dev/null; do sleep 2; done
timeout 1500 node lab.cjs main dbl.cjs > dbl.txt 2>&1
NOGL=1 timeout 1500 node lab.cjs before lbtap2.cjs > lbbefore.txt 2>&1
PATCH=1 timeout 1500 node lab.cjs main lbtap2.cjs > lbpatchgl.txt 2>&1
echo done > q2.done
