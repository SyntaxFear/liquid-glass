import sys
from PIL import Image
o,h,*n=sys.argv[1:]
a=[Image.open(f'pics/{i}.png') for i in n]; a=[x.crop((0,0,x.width,int(h) or x.height)) for x in a]
W=a[0].width; c=2 if len(a)>1 else 1
H=a[0].height; w=Image.new('RGB',(W*c,H*((len(a)+c-1)//c)))
for i,x in enumerate(a): w.paste(x,(W*(i%c),H*(i//c)))
w.save(f'pics/{o}.png')
