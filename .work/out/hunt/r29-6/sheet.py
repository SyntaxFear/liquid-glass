import sys
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f) for f in fs]
h=max(i.height for i in ims); w=sum(i.width+6 for i in ims); o=Image.new('RGB',(w,h),'white'); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width+6
o.save(sys.argv[1])
