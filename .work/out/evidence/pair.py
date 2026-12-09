# pair.py <out> <title|name|crop l,t,r,b> …  : rows of before | after
import sys; from PIL import Image,ImageDraw,ImageFont
R='/home/user/liquid-glass/.work/out/evidence/'; F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
rows=[]
for a in sys.argv[2:]:
    t,n,c=(a.split('|')+[''])[:3]; box=tuple(map(int,c.split(','))) if c else None
    ims=[Image.open(R+d+'/'+n+'.png').convert('RGB') for d in ('before','main')]; rows.append((t,[i.crop(box) if box else i for i in ims]))
W=max(i.width for _,p in rows for i in p); H=sum(max(i.height for i in p)+44 for _,p in rows)
S=Image.new('RGB',(2*W+36,H+50),'white'); d=ImageDraw.Draw(S)
d.text((12,14),'BEFORE',fill='#c1121f',font=F(20)); d.text((W+24,14),'AFTER',fill='#0a7d33',font=F(20)); y=46
for t,p in rows:
    d.text((12,y+8),t,fill='#222',font=F(15)); y+=34
    for k,i in enumerate(p): S.paste(i,(12+k*(W+12),y))
    y+=max(i.height for i in p)+10
S.save(R+sys.argv[1]); print(S.size)
