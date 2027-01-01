import json,sys
from PIL import Image,ImageChops,ImageStat
import os
d=os.path.dirname(os.path.abspath(__file__))+'/pic/'
for t in sys.argv[1:]:
    im=Image.open(d+f'svg-{t}.png').convert('RGB');j=json.load(open(d+f'svg-{t}.json'));top=j[0];bad=[]
    for n,x,y,w,h in j[1:]:
        a=im.crop((int(x),int(y),int(x+w),int(y+h)));b=im.crop((int(x),int(y+top-16),int(x+w),int(y+top-16+h)))
        m=sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)/3
        if m>1.2:bad.append(f'{n}:{m:.1f}')
    print(t,len(j)-1,'cells; differ:',' '.join(bad))
