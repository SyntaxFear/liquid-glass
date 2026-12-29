cd /home/user/liquid-glass; ONLY=$1 timeout 115 node .work/tools/try.cjs main .work/out/hunt/r24-2/demos3.cjs 2>&1 | cut -c1-300; cd .work/out/hunt/r24-2; rm -f e-$1.png; python3 pics.py e-$1.png $(ls d[1-4].png)
rm -f d[1-4].png
