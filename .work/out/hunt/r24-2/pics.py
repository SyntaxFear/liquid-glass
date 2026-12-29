import sys
from PIL import Image
out,*fs=sys.argv[1:]
ims=[Image.open(f).convert('RGB') for f in fs]
h=min(760,max(i.height for i in ims)); ims=[i.resize((int(i.width*h/i.height),h)) for i in ims]
W=sum(i.width for i in ims)+8*len(ims); o=Image.new('RGB',(W,h),'red'); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width+8
if W>2600: o=o.resize((2600,int(h*2600/W)))
o.save(out)
