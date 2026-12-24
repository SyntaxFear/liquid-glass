# python3 crop.py out.png scale A B file x0 y0 x1 y1 [file ...]   A over B, enlarged
import sys
from PIL import Image
o,s,A,B=sys.argv[1:5];s=float(s);a=sys.argv[5:];P=[]
for i in range(0,len(a),5):
  f=a[i];b=tuple(map(int,a[i+1:i+5]))
  for d in(A,B):
    c=Image.open(f'{d}/{f}').convert('RGB').crop(b);P.append(c.resize((int(c.size[0]*s),int(c.size[1]*s)),Image.LANCZOS))
W=max(p.size[0] for p in P);k=Image.new('RGB',(W,sum(p.size[1]+4 for p in P)),(255,0,200));y=0
for p in P:k.paste(p,(0,y));y+=p.size[1]+4
k.save(o)
