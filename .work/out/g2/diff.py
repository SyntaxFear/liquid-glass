import sys
from PIL import Image,ImageChops
for a,b in zip(sys.argv[1::2],sys.argv[2::2]):
    x=Image.open(a).convert('RGB');y=Image.open(b).convert('RGB')
    d=ImageChops.difference(x,y) if x.size==y.size else None
    print(a.split('/')[-1],x.size==y.size and (d.getbbox() or 'same'),d and [e[1] for e in d.getextrema()])
