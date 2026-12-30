import sys,glob
from PIL import Image
out,cols,*fs=sys.argv[1:];cols=int(cols);im=[Image.open(f) for f in fs];w=max(i.width for i in im);h=max(i.height for i in im)
o=Image.new('RGB',(w*cols,h*((len(im)+cols-1)//cols)),'red')
for n,i in enumerate(im):o.paste(i,(n%cols*w,n//cols*h))
o.save(out)
