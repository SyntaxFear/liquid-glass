cd /home/user/liquid-glass/.work/out/m6
ONLY=table,warns,undo timeout 600 node lab.cjs m6 rest.cjs > rest2-m6.txt 2>&1
BARS=1 timeout 600 node lab.cjs m6 pics.cjs > pics-m6.txt 2>&1
BARS=1 timeout 600 node lab.cjs main pics.cjs > pics-main.txt 2>&1
bash geo.sh 900 m6 main > geo-900.txt 2>&1
