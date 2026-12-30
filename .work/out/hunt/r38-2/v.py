import sys
from PIL import Image
im=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
W=sum(i.width for i in im)+8*len(im);c=Image.new('RGB',(W,max(i.height for i in im)),(255,0,255));x=0
for i in im: c.paste(i,(x,0));x+=i.width+8
c.save(sys.argv[1])
