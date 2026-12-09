import sys
from PIL import Image
o,c,W,*f=sys.argv[1:]; c=int(c); W=int(W)
ims=[Image.open(x).convert('RGB') for x in f]; ims=[i.resize((W,int(i.height*W/i.width))) for i in ims]
rows=[ims[i:i+c] for i in range(0,len(ims),c)]; out=Image.new('RGB',(W*c,sum(max(i.height for i in r) for r in rows))); y=0
for r in rows:
    for k,i in enumerate(r): out.paste(i,(k*W,y))
    y+=max(i.height for i in r)
out.save(o)
