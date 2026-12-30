import sys
from PIL import Image
o=sys.argv[1]; ims=[Image.open(f+'.png') for f in sys.argv[2:]]
r=Image.new('RGB',(max(i.width for i in ims),sum(i.height for i in ims))); y=0
for m in ims: r.paste(m,(0,y)); y+=m.height
r.save(o)
