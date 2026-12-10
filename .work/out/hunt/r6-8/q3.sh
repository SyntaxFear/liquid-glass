while pgrep -f "van.cjs g" >/dev/null; do sleep 1; done
kill -STOP $(pgrep -f "runall.sh dk") 2>/dev/null; while pgrep -f "steps.cjs dk" >/dev/null; do sleep 1; done
timeout 900 node toast.cjs > toast.txt 2>&1; timeout 900 node dt.cjs > dt.txt 2>&1; echo FIN >> dt.txt
kill -CONT $(pgrep -f "runall.sh dk")
