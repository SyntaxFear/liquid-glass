import sys
from PIL import Image
o,c,w,*f=sys.argv[1:];c=int(c);w=int(w)
im=[Image.open(x+'.png').convert('RGB') for x in f];im=[i.resize((w,int(i.height*w/i.width))) for i in im];h=max(i.height for i in im)
W=Image.new('RGB',(c*(w+6),((len(im)+c-1)//c)*(h+6)),(200,0,200))
for k,i in enumerate(im): W.paste(i,((k%c)*(w+6),(k//c)*(h+6)))
W.save(o)
