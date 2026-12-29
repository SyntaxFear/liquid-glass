#!/bin/bash
# all sheets of a component side by side in one
cd "$(dirname "$0")"; python3 - "$1" <<'P'
import sys,glob
from PIL import Image
fs=sorted(glob.glob(f'y-{sys.argv[1]}*.png'))+sorted(glob.glob(f'x-{sys.argv[1]}-*.png'))
ims=[Image.open(f) for f in fs]
out=[]
for i in ims:
    out.append(i)
h=max(sum(i.height+10 for i in out[:-2]),out[-2].height,out[-1].height) if len(out)>2 else max(i.height for i in out)
cols=[out[:-2],[out[-2]],[out[-1]]]
W=sum(max([i.width for i in c] or [0])+10 for c in cols);S=Image.new('RGB',(W,h),'white');x=0
for c in cols:
    y=0
    for i in c: S.paste(i,(x,y)); y+=i.height+10
    x+=max([i.width for i in c] or [0])+10
# whites cut
S.save('z.png'); print(S.size)
P
