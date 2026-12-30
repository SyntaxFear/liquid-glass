import sys
from PIL import Image
f=sys.argv[2:]; ims=[Image.open(x) for x in f]; w=max(i.width for i in ims); h=max(i.height for i in ims); n=int(__import__("os").environ.get("N","2"))
o=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)))
for i,m in enumerate(ims): o.paste(m,((i%n)*w,(i//n)*h))
o.save(sys.argv[1])
