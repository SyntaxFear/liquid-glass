import sys
from PIL import Image
out,*fs=sys.argv[1:]
ims=[Image.open(f).convert('RGB') for f in fs]
h=max(i.height for i in ims); W=sum(i.width+10 for i in ims)
s=Image.new('RGB',(W,h),(255,0,255)); x=0
for i in ims: s.paste(i,(x,0)); x+=i.width+10
k=min(1,2000/W,2000/h); s.resize((int(W*k),int(h*k)),Image.LANCZOS).save(out)
