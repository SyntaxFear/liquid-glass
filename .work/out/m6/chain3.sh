cd /home/user/liquid-glass/.work/out/m6
timeout 600 node lab.cjs m6 stays.cjs > stays-m6.txt 2>&1
ONLY=R6-3.1 BARS=1 timeout 600 node lab.cjs m6 pics.cjs > pics3-m6.txt 2>&1
ONLY=R6-3.1 BARS=1 timeout 600 node lab.cjs main pics.cjs > pics3-main.txt 2>&1
bash geo.sh 390 m6 main > geo-390.txt 2>&1
