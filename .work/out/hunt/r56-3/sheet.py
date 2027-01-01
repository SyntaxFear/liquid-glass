import sys
from PIL import Image, ImageDraw
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); im=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
im=[i.resize((w,round(i.height*w/i.width))) for i in im]; h=max(i.height for i in im); r=-(-len(im)//c)
s=Image.new('RGB',(c*(w+6),r*(h+6)),(255,0,255))
for n,i in enumerate(im):
  s.paste(i,(n%c*(w+6),n//c*(h+6))); ImageDraw.Draw(s).text((n%c*(w+6)+4,n//c*(h+6)+4),str(n+1),fill=(255,0,0))
s.save(o,quality=88)
