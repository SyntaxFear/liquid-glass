import sys
from PIL import Image
o,*f=sys.argv[1:]
im=[Image.open(x).convert('RGB') for x in f]
h=max(i.height for i in im);W=sum(i.width+8 for i in im)
c=Image.new('RGB',(W,h),(200,0,200));x=0
for i in im: c.paste(i,(x,0));x+=i.width+8
c.save(o)
