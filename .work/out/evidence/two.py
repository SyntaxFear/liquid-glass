# two.py <folder of n-before/-after.png> <out.png> "<name>|<title>[|l,t,r,b[|width]]" …
import sys; from PIL import Image,ImageDraw,ImageFont
D,O=sys.argv[1:3]; F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n); rows=[]
for a in sys.argv[3:]:
    n,t,c,w=(a.split('|')+['',''])[:4]; b=tuple(map(int,c.split(','))) if c else None; w=int(w or 620); p=[]
    for k in ('before','after'):
        i=Image.open(f'{D}/{n}-{k}.png').convert('RGB'); i=i.crop(b) if b else i; w2=min(w,i.width); p.append(i.resize((w2,round(i.height*w2/i.width)),Image.LANCZOS))
    rows.append((t,p))
W=max(i.width for _,p in rows for i in p); H=sum(max(i.height for i in p)+44 for _,p in rows)
S=Image.new('RGB',(2*W+36,H+50),'#f2ede4'); d=ImageDraw.Draw(S); d.text((12,14),'BEFORE',fill='#c1121f',font=F(20)); d.text((W+24,14),'AFTER',fill='#0a7d33',font=F(20)); y=46
for t,p in rows:
    d.text((12,y+8),t,fill='#222',font=F(15)); y+=34
    for k,i in enumerate(p): S.paste(i,(12+k*(W+12),y))
    y+=max(i.height for i in p)+10
S.save(O); print(S.size)
