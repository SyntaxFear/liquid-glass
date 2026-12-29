import sys
from PIL import Image
out,*fs=sys.argv[1:]
ims=[Image.open(f).convert('RGB') for f in fs]; W=1900; x=y=h=0; pos=[]
for i in ims:
    if x+i.width>W: x=0; y+=h+8; h=0
    pos.append((x,y)); x+=i.width+8; h=max(h,i.height)
o=Image.new('RGB',(W,y+h),(200,0,200))
for i,p in zip(ims,pos): o.paste(i,p)
o.save(out)
