import sys
from PIL import Image
ims=[Image.open(x).convert('RGB') for x in sys.argv[2:]];k=float(sys.argv[1])
ims=[i.resize((int(i.width*k),int(i.height*k))) for i in ims]
c=Image.new('RGB',(sum(i.width+8 for i in ims),max(i.height for i in ims)));x=0
for i in ims: c.paste(i,(x,0));x+=i.width+8
c.save('cmp.png')
