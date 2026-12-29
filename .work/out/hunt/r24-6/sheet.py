import sys
from PIL import Image
out,*fs=sys.argv[1:]
ims=[Image.open(f).convert('RGB') for f in fs]
H=760
ims=[i.resize((int(i.width*min(1,H/i.height)),int(i.height*min(1,H/i.height)))) for i in ims]
rows=[[]];w=0
for i in ims:
    if w+i.width>2000: rows.append([]);w=0
    rows[-1].append(i);w+=i.width+8
W=max(sum(i.width+8 for i in r) for r in rows);S=Image.new('RGB',(W,sum(max(i.height for i in r)+8 for r in rows)),'red');y=0
for r in rows:
    x=0
    for i in r: S.paste(i,(x,y));x+=i.width+8
    y+=max(i.height for i in r)+8
S.save(out)
