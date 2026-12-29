import sys
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f).convert('RGB') for f in fs]; h=520
ims=[i.resize((int(i.width*h/i.height),h)) for i in ims]; per=4 if len(ims)>3 else len(ims); rows=[ims[i:i+per] for i in range(0,len(ims),per)]
W=max(sum(i.width+6 for i in r) for r in rows); o=Image.new('RGB',(W,(h+6)*len(rows)),(200,0,200))
for y,r in enumerate(rows):
  x=0
  for i in r: o.paste(i,(x,y*(h+6))); x+=i.width+6
o.save(sys.argv[1])
