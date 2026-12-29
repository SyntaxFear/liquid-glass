import sys
from PIL import Image
o=sys.argv[1]; ims=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
w=max(i.width for i in ims); r=Image.new('RGB',(w,sum(i.height+4 for i in ims)),'red'); y=0
for i in ims: r.paste(i,(0,y)); y+=i.height+4
r.save(o)
