import sys
from PIL import Image
out,cols,*fs=sys.argv[1:]
ims=[Image.open(f).convert('RGB') for f in fs];c=int(cols);w=max(i.width for i in ims)
rows=[ims[i:i+c] for i in range(0,len(ims),c)]
H=sum(max(i.height for i in r)+8 for r in rows);o=Image.new('RGB',(w*c+8*c,H),(200,0,200));y=0
for r in rows:
  x=0
  for i in r:o.paste(i,(x,y));x+=w+8
  y+=max(i.height for i in r)+8
o.save(out)
