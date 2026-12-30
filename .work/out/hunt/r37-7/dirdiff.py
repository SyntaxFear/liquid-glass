import sys,glob,os
from PIL import Image,ImageChops
d=os.path.dirname(os.path.abspath(__file__))+'/dir/'
for a in sorted(glob.glob(d+'*-a.png')):
    b=a[:-5]+'b.png'
    if not os.path.exists(b): continue
    A,B=Image.open(a).convert('L'),Image.open(b).convert('L')
    if A.size!=B.size: print('SIZE',os.path.basename(a)); continue
    x=ImageChops.difference(A,B).point(lambda v:255 if v>24 else 0); n=x.histogram()[255]
    if n>30: print(n,os.path.basename(a)[:-6],x.getbbox())
