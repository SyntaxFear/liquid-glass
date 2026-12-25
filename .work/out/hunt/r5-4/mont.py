import sys,glob
from PIL import Image
f=sorted(glob.glob(sys.argv[1])); I=[Image.open(x) for x in f]; c=int(sys.argv[3]) if len(sys.argv)>3 else 1
W=max(i.width for i in I)+6;R=[I[k:k+c] for k in range(0,len(I),c)]
o=Image.new('RGB',(W*c,sum(max(i.height for i in r)+6 for r in R)),(255,0,255));y=0
for r in R:
  for k,i in enumerate(r):o.paste(i,(k*W,y))
  y+=max(i.height for i in r)+6
o.save(sys.argv[2]);print(o.size,f)
