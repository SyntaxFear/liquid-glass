# python3 df.py A B [min%] [sheet-prefix]: differing pictures; side-by-side strips A|B, several to a sheet
import sys,os,glob
from PIL import Image,ImageDraw,ImageChops
A,B=sys.argv[1:3];m=float(sys.argv[3]) if len(sys.argv)>3 else .05;pre=sys.argv[4] if len(sys.argv)>4 else None;pat=sys.argv[5] if len(sys.argv)>5 else ''
R=[];n=0
for f in sorted(os.listdir(A)):
  if not f.endswith('.png') or pat not in f or not os.path.exists(f'{B}/{f}'):continue
  n+=1;a=Image.open(f'{A}/{f}').convert('RGB');b=Image.open(f'{B}/{f}').convert('RGB')
  if a.size!=b.size:R.append((100,f,None));continue
  d=ImageChops.difference(a,b);r,g,bl=d.split();d=ImageChops.lighter(ImageChops.lighter(r,g),bl).point(lambda v:255 if v>20 else 0)
  c=d.histogram()[255]*100/(a.size[0]*a.size[1])
  if c>=m:R.append((c,f,d.getbbox()))
print(n,'compared,',len(R),'differ')
for c,f,b in sorted(R,key=lambda x:x[1]):print(f'{c:.2f}% {f} {b}')
if pre:
  cells=[]
  for c,f,b in sorted(R,key=lambda x:x[1]):
    x=Image.open(f'{A}/{f}').convert('RGB');y=Image.open(f'{B}/{f}').convert('RGB');w=x.size[0]+y.size[0]+6;h=max(x.size[1],y.size[1])
    k=Image.new('RGB',(w,h+16),(255,255,0));k.paste(x,(0,16));k.paste(y,(x.size[0]+6,16));ImageDraw.Draw(k).text((3,2),f'{f}  {c:.2f}%  {A} | {B}',fill=(0,0,0));cells.append(k)
  phone='phone' in pat;cols=4 if phone else 2;per=cols*(2 if phone else 3)
  for i in range(0,len(cells),per):
    q=cells[i:i+per];cw=max(c.size[0] for c in q);ch=max(c.size[1] for c in q);rows=-(-len(q)//cols)
    s=Image.new('RGB',(cw*cols+8*(cols-1),ch*rows),(200,0,200))
    for j,c in enumerate(q):s.paste(c,((j%cols)*(cw+8),(j//cols)*ch))
    s.thumbnail((2000,2000));s.save(f'{pre}-{i//per:02d}.png')
  print('sheets',-(-len(cells)//per))
