while pgrep -f "q2.sh|q3.sh" >/dev/null; do sleep 2; done
timeout 900 node lab.cjs main emoji.cjs > emoji.txt 2>&1
timeout 900 node lab.cjs before emoji.cjs > emojib.txt 2>&1
echo done > q4.done
