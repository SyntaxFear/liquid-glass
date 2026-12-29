import sys
from PIL import Image
out,*fs=sys.argv[1:]
H=1000
ims=[Image.open(f).convert('RGB') for f in fs]
ims=[i.resize((max(1,int(i.width*H/i.height)),H)) if i.height>H else i for i in ims]
W=sum(i.width+8 for i in ims); s=Image.new('RGB',(W,H),'red'); x=0
for i in ims: s.paste(i,(x,0)); x+=i.width+8
s.save(out)
