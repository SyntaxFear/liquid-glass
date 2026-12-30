import sys,glob,os
from PIL import Image
import numpy as np
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'pics')
for L in sorted(glob.glob(D+'/*.L.png')):
    b=L[:-6]
    if not os.path.exists(b+'.F.png'): continue
    l=np.asarray(Image.open(L).convert('RGB')).astype(int); f=np.asarray(Image.open(b+'.F.png').convert('RGB')).astype(int)
    n=os.path.basename(b)
    if l.shape!=f.shape: print('SIZE',n); continue
    d=np.abs(l-f).max(2); c=int((d>16).sum())
    if c: ys,xs=np.where(d>16); print(n,c,'max',d.max(),'box',xs.min(),ys.min(),xs.max(),ys.max())
    else: print(n,'alike')
    w=Image.new('RGB',(l.shape[1]*2+8,l.shape[0]),(200,0,200)); w.paste(Image.open(L).convert('RGB'),(0,0)); w.paste(Image.open(b+'.F.png').convert('RGB'),(l.shape[1]+8,0)); w.save(D+'/X-'+n+'.png')
    os.remove(L); os.remove(b+'.F.png')
