import sys
from PIL import Image
import glob
pat,cols,size,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
fs=sorted(glob.glob(pat)); ims=[Image.open(f).convert('RGB') for f in fs]
for i in ims: i.thumbnail((size,size))
rows=[ims[k:k+cols] for k in range(0,len(ims),cols)]
c=Image.new('RGB',(max(sum(i.width+4 for i in r) for r in rows),sum(max(i.height for i in r)+4 for r in rows)),'red'); y=0
for r in rows:
  x=0
  for i in r: c.paste(i,(x,y)); x+=i.width+4
  y+=max(i.height for i in r)+4
c.save(out); print([f.split('/')[-1] for f in fs])
