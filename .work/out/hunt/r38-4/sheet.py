import sys
from PIL import Image
o,*f=sys.argv[1:]; I=[Image.open(x+'.png').convert('RGB') for x in f]; w=sum(i.width+6 for i in I); s=Image.new('RGB',(w,max(i.height for i in I)),(200,0,200)); x=0
for i in I: s.paste(i,(x,0)); x+=i.width+6
s.save(o+'.png')
