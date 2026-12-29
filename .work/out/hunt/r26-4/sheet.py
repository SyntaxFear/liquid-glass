import sys
from PIL import Image
out,h,*f=sys.argv[1:]
im=[Image.open(x).convert('RGB') for x in f]; h=int(h)
im=[i.resize((max(1,round(i.width*h/i.height)),h)) if i.height>h else i for i in im]
W=sum(i.width+8 for i in im); s=Image.new('RGB',(W,h),(255,0,255)); x=0
for i in im: s.paste(i,(x,0)); x+=i.width+8
s.save(out)
