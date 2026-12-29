import sys
from PIL import Image, ImageDraw
out,*fs=sys.argv[1:]
rows=[[]];w=0
for k,f in enumerate(fs):
    i=Image.open(f).convert('RGB'); s=min(1,430/i.height) if i.width>i.height else min(1,520/i.height)
    i=i.resize((int(i.width*s),int(i.height*s)),Image.LANCZOS); ImageDraw.Draw(i).text((4,i.height-14),str(k),fill='red')
    if w+i.width>2000: rows.append([]);w=0
    rows[-1].append(i);w+=i.width+6
W=max(sum(i.width+6 for i in r) for r in rows);S=Image.new('RGB',(W,sum(max(i.height for i in r)+6 for r in rows)),'red');y=0
for r in rows:
    x=0
    for i in r: S.paste(i,(x,y));x+=i.width+6
    y+=max(i.height for i in r)+6
S.save(out)
