import glob,sys
from PIL import Image,ImageChops
for f in sorted(glob.glob('n4/px/main-*.png')):
    a=Image.open(f).convert('RGB');g=f.replace('main-','n4-')
    b=Image.open(g).convert('RGB');
    if a.size!=b.size: print(f,a.size,b.size);continue
    d=ImageChops.difference(a,b); e=d.getextrema(); n=sum(1 for x in d.convert('L').getdata() if x)
    print(f[8:],'max',max(x[1] for x in e),'px',n,d.getbbox())
