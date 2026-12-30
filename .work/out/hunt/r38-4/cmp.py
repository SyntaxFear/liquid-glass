import sys, os
from PIL import Image
import numpy as np
for b in sys.argv[1:]:
    l=np.asarray(Image.open(b+'.L.png').convert('RGB')).astype(int); f=np.asarray(Image.open(b+'.F.png').convert('RGB')).astype(int)
    if l.shape!=f.shape: print('SIZE',b); continue
    d=np.abs(l-f).max(2); n=int((d>24).sum())
    if n>12:
        ys,xs=np.where(d>24); print('PIX',b,n,'max',d.max(),'box',xs.min(),ys.min(),xs.max(),ys.max())
        w=Image.new('RGB',(l.shape[1]*2+8,l.shape[0]),(200,0,200)); w.paste(Image.open(b+'.L.png').convert('RGB'),(0,0)); w.paste(Image.open(b+'.F.png').convert('RGB'),(l.shape[1]+8,0)); w.save('X-'+b+'.png')
    os.remove(b+'.L.png'); os.remove(b+'.F.png')
