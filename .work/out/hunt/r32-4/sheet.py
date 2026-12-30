import sys
from PIL import Image
out, w, cols, *f = sys.argv[1:]; w=int(w); cols=int(cols)
im=[Image.open(x).convert('RGB') for x in f]; im=[i.resize((w, round(i.height*w/i.width)), Image.LANCZOS) for i in im]
h=max(i.height for i in im); rows=-(-len(im)//cols); s=Image.new('RGB',(cols*(w+6),rows*(h+6)),'red')
for n,i in enumerate(im): s.paste(i,(n%cols*(w+6),n//cols*(h+6)))
s.save(out)
