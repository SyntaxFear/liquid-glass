import sys
from PIL import Image
o=sys.argv[1]; ims=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
h=max(i.height for i in ims); w=sum(i.width+8 for i in ims); s=Image.new('RGB',(w,h),'red'); x=0
for i in ims: s.paste(i,(x,0)); x+=i.width+8
s.thumbnail((1900,1500)); s.save(o)
