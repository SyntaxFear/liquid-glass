import sys
from PIL import Image
o,h,*f=sys.argv[1:]; h=int(h)
im=[Image.open(x).convert('RGB') for x in f]; im=[i.resize((max(1,i.width*h//i.height),h)) for i in im]
w=sum(i.width+6 for i in im); s=Image.new('RGB',(w,h),'red'); x=0
for i in im: s.paste(i,(x,0)); x+=i.width+6
s.save(o)
