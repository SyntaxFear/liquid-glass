import sys, json
from PIL import Image
import numpy as np
f=sys.argv[1]
a=np.asarray(Image.open(f+'.a.png').convert('RGB')).astype(int);b=np.asarray(Image.open(f+'.b.png').convert('RGB')).astype(int)
if a.shape!=b.shape: print(json.dumps({'n':10**6,'max':255,'box':'size'}))
else:
  d=np.abs(a-b).max(2);m=d>10;n=int(m.sum());o={'n':n,'max':int(d.max())}
  if n: y,x=np.where(m);o['box']=f'[{x.min()},{y.min()} {x.max()},{y.max()}]'
  print(json.dumps(o))
