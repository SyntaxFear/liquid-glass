import sys
from PIL import Image
out,cols,*fs=sys.argv[1:]; cols=int(cols); ims=[Image.open(f).convert('RGB') for f in fs]
w=max(i.width for i in ims); h=max(i.height for i in ims); r=-(-len(ims)//cols)
s=Image.new('RGB',(w*cols+8*(cols-1),h*r+8*(r-1)),'#f0f')
for k,i in enumerate(ims): s.paste(i,((k%cols)*(w+8),(k//cols)*(h+8)))
s.save(out)
