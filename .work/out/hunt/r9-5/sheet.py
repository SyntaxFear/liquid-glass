import sys,os
from PIL import Image,ImageDraw
# sheet.py out cols width dir mode suffixes(,) ids...
o,c,w,d,m,sf=sys.argv[1:7];c=int(c);w=int(w);T=[]
for i in sys.argv[7:]:
  for s in sf.split(','):
    f=f'{d}/{i}--{m}-{s}.png'
    if not os.path.exists(f):continue
    k=Image.open(f).convert('RGB')
    k=k.resize((w,k.size[1]*w//k.size[0]),Image.LANCZOS);n=Image.new('RGB',(w,k.size[1]+14),(255,255,0));ImageDraw.Draw(n).text((3,1),i.replace('glass-','')+' '+s,fill=(0,0,0));n.paste(k,(0,14));T.append(n)
h=max(t.size[1] for t in T);r=-(-len(T)//c);S=Image.new('RGB',(c*(w+4),r*(h+4)),(255,0,255))
for j,t in enumerate(T):S.paste(t,(j%c*(w+4),j//c*(h+4)))
S.save(o)
