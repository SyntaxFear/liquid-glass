import sys
from PIL import Image
# sheet.py out scale cols files…
o,s,c=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]); im=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
w=max(i.width for i in im);h=max(i.height for i in im); r=-(-len(im)//c)
O=Image.new('RGB',(w*c,h*r))
for i,x in enumerate(im): O.paste(x,((i%c)*w,(i//c)*h))
O.resize((int(O.width*s),int(O.height*s))).save(o)
