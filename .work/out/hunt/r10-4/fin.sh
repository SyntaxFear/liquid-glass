cd /home/user/liquid-glass/.work/out/hunt/r10-4
for P in "" 1; do PATCH=$P SCENES=own timeout 150 node lab.cjs main ownpic.cjs 2>&1 | grep -v "^ \|warning"; done
NOGL=1 SCENES=own timeout 100 node lab.cjs before own.cjs 2>&1 | grep "PASS\|FAIL\|rror"
