import sys
from PIL import Image
out,h,*names=sys.argv[1:]; h=int(h)
ims=[Image.open(n+'.png').convert('RGB') for n in names]; ims=[i.resize((int(i.width*h/i.height),h)) for i in ims]
s=Image.new('RGB',(sum(i.width+8 for i in ims),h),'red'); x=0
for i in ims: s.paste(i,(x,0)); x+=i.width+8
s.save(out)
