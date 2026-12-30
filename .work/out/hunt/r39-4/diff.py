import sys,numpy as np
from PIL import Image
a=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB')
if a.size!=b.size: print('size',a.size,b.size)
w=min(a.width,b.width);h=min(a.height,b.height)
d=np.abs(np.asarray(a.crop((0,0,w,h))).astype(int)-np.asarray(b.crop((0,0,w,h)))).max(2)>14
ys,xs=np.nonzero(d);print(int(d.sum()),(int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())) if len(xs) else '')
c=[(int(d[y:y+40,x:x+40].sum()),x,y) for y in range(0,h,40) for x in range(0,w,40)];print(sorted([k for k in c if k[0]>25],reverse=True)[:12])
Image.fromarray((d*255).astype('uint8')).save(sys.argv[3])
