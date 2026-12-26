import sys
from PIL import Image
import os
d=os.path.dirname(os.path.abspath(__file__))
def crop(f):
    im=Image.open(f).convert('RGB'); return im
fs=sys.argv[2:]; ims=[crop(f'{d}/{f}.png') for f in fs]; w=sum(i.width for i in ims)+8*len(ims); o=Image.new('RGB',(w,max(i.height for i in ims)),'magenta'); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width+8
o.save(f'{d}/{sys.argv[1]}.png')
