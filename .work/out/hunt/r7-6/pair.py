# pair.py out A B cols scale file:x0,y0,x1,y1 ...  pairs left|right
import sys
from PIL import Image
o,A,B,c,s=sys.argv[1:6];c=int(c);s=float(s);P=[]
for a in sys.argv[6:]:
  f,b=a.split(':');b=tuple(map(int,b.split(',')))
  X=[Image.open(f'{d}/{f}.png').convert('RGB').crop(b) for d in(A,B)];w,h=X[0].size
  k=Image.new('RGB',(2*w+4,h),(255,255,0));k.paste(X[0],(0,0));k.paste(X[1],(w+4,0));P.append(k.resize((int(k.size[0]*s),int(h*s)),Image.LANCZOS))
R=[P[i:i+c] for i in range(0,len(P),c)];W=max(sum(p.size[0]+8 for p in r) for r in R);H=sum(max(p.size[1] for p in r)+8 for r in R)
k=Image.new('RGB',(W,H),(255,0,255));y=0
for r in R:
  x=0
  for p in r:k.paste(p,(x,y));x+=p.size[0]+8
  y+=max(p.size[1] for p in r)+8
k.thumbnail((2000,2000));k.save(o)
