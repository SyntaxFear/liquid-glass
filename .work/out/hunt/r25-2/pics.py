import sys
from PIL import Image, ImageChops
out,*fs=sys.argv[1:]
ims=[]
for f in fs:
    i=Image.open(f).convert('RGB'); bg=Image.new('RGB',i.size,i.getpixel((1,i.height-1))); b=ImageChops.difference(i,bg).getbbox()
    if b: i=i.crop((0,0,i.width,min(i.height,b[3]+8)))
    if i.width==780: i=i.resize((390,i.height//2))
    ims.append(i)
rows=[];row=[];w=0
for i in ims:
    if row and w+i.width>1950: rows.append(row);row=[];w=0
    row.append(i);w+=i.width+8
rows.append(row)
W=max(sum(i.width+8 for i in r) for r in rows);H=sum(max(i.height for i in r)+8 for r in rows)
o=Image.new('RGB',(W,H),'red');y=0
for r in rows:
    x=0
    for i in r:o.paste(i,(x,y));x+=i.width+8
    y+=max(i.height for i in r)+8
o.save(out)
