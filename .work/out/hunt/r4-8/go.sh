cd /home/user/liquid-glass/.work/out/hunt/r4-8; python3 gen.py; SPEC=$1 timeout 280 node run.cjs ${2:-main} shots.cjs | sed -E 's/\(sheet&[^)]*\)//; /^\(waiting/d'
