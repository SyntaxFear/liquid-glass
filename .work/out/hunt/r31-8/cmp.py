import glob,sys
from PIL import Image,ImageChops
for a in sorted(glob.glob('pic/docs3-*.png')):
    b=a.replace('docs3-','main-')
    try: x,y=Image.open(a).convert('RGB'),Image.open(b).convert('RGB')
    except Exception: print('none',b); continue
    d=ImageChops.difference(x,y); g=d.convert('L').point(lambda v:255 if v>16 else 0); n=g.histogram()[255]
    if n>30: print(a[10:-4],n,g.getbbox())
