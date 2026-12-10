while pgrep -f "run.cjs main ssr.cjs" >/dev/null; do sleep 1; done
R="timeout 600 node run.cjs main"
$R foc.cjs > foc.txt 2>&1
MODE=forced $R pics.cjs > f1.txt 2>&1
MODE=forced OPEN=1 $R pics.cjs > f2.txt 2>&1
MAX=580000 $R live.cjs > live.txt 2>&1
MAX=580000 $R big.cjs > big.txt 2>&1
MAX=500000 $R shift.cjs > shift.txt 2>&1
MODE=print THEME=dark $R pics.cjs > p1.txt 2>&1
MODE=print THEME=light $R pics.cjs > p2.txt 2>&1
FORCED=1 MAX=560000 $R walk.cjs > walk-forced.txt 2>&1
