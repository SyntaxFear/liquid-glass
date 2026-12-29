#!/bin/bash
# look.sh slug : the six sheets of a component one under the other
cd "$(dirname "$0")"; python3 - "$1" <<'P'
import sys,os
from PIL import Image
s=sys.argv[1]; fs=[f'sheet-{s}-{t}{g}{k}.png' for t in ('light','dark') for g,k in (('0','a'),('1','a'),('1','b'))]
ims=[Image.open(f).convert('RGB') for f in fs if os.path.exists(f)]
for th,part in (('light',[f for f in fs if 'light' in f]),('dark',[f for f in fs if 'dark' in f])):
    ims=[Image.open(f).convert('RGB') for f in part if os.path.exists(f)]
    if not ims: continue
    W=max(i.width for i in ims); H=sum(i.height for i in ims); o=Image.new('RGB',(W,H),(200,0,200)); y=0
    for i in ims: o.paste(i,(0,y)); y+=i.height
    o.save(f'all-{s}-{th}.png'); print(o.size)
P
