import json,glob,re
from PIL import Image,ImageChops
D='/home/user/liquid-glass/.work/out/hunt/r32-4/pairs/'
B=json.load(open(D+'boxes.json')); out=[]
for f in sorted(glob.glob(D+'*-moved.png')):
  a=Image.open(f).convert('RGB'); b=Image.open(f.replace('moved','fresh')).convert('RGB')
  for k,box in B.items():
    x,y=a.crop(box),b.crop(box); d=ImageChops.difference(x,y).convert('L').point(lambda v:255 if v>40 else 0); n=d.histogram()[255]
    if n>25: name=re.search(r'(\d-\d)-moved',f)[1]; print(name,k,n,d.getbbox()); out.append((name,k,x,y))
w=470
if out:
  s=Image.new('RGB',(4*(w+6),(-(-len(out)//2))*408),'red')
  for i,(n,k,x,y) in enumerate(out):
    for j,z in enumerate((x,y)): s.paste(z.crop((0,0,w,400)),((i%2*2+j)*(w+6),i//2*408))
  s.save(D+'../pairs.png')
