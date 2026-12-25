import sys
from PIL import Image
out,cols,*f=sys.argv[1:];cols=int(cols);im=[Image.open(x).convert('RGB') for x in f]
w=max(i.width for i in im);h=max(i.height for i in im);r=-(-len(im)//cols)
o=Image.new('RGB',(cols*(w+6),r*(h+6)),(200,0,200))
for n,i in enumerate(im):o.paste(i,((n%cols)*(w+6),(n//cols)*(h+6)))
o.save(out)
