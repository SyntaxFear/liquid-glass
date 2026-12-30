import sys
from PIL import Image
# side.py out scale x0 y0 x1 y1 a b ...
o,sc,*r=sys.argv[1:];box=tuple(map(int,r[:4]));ims=[Image.open(f).convert('RGB').crop(box) for f in r[4:]]
sc=float(sc);ims=[i.resize((int(i.width*sc),int(i.height*sc))) for i in ims]
w=Image.new('RGB',(sum(i.width+8 for i in ims),max(i.height for i in ims)),'black');x=0
for i in ims: w.paste(i,(x,0));x+=i.width+8
w.save(o)
