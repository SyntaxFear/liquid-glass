cd /home/user/liquid-glass/.work/out/m6
timeout 600 node lab.cjs m6 rest.cjs > rest-m6.txt 2>&1
timeout 600 node lab.cjs main rest.cjs > rest-main.txt 2>&1
timeout 600 node lab.cjs main menus.cjs > menus-main.txt 2>&1
