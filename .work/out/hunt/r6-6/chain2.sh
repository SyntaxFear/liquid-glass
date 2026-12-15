while pgrep -f "bash chain.sh" >/dev/null; do sleep 2; done
R="timeout 900 node run.cjs main"
MAX=600000 $R shift.cjs > shift.txt 2>&1
GL=1 OUT=gl-dark THEME=dark MAX=850000 $R con.cjs > con-gl-dark.txt 2>&1
GL=1 OUT=gl-light THEME=light MAX=850000 $R con.cjs > con-gl-light.txt 2>&1
FS=32 PHONE=1 MAX=600000 $R big.cjs > big32.txt 2>&1
ALL=1 OUT=all THEME=dark MAX=850000 $R axe.cjs > axe-all.txt 2>&1
