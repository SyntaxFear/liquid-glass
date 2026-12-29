import sys,glob,re,os
from PIL import Image, ImageDraw
# sheet.py out glob : one row per frame/theme/g, one column per step
fs=glob.glob(sys.argv[2]); rows={}
for f in fs:
  m=re.match(r'x-(.+)-(\w+)-(\w+)-(\d)-(\d+)(\w+)\.png',os.path.basename(f)); rows.setdefault((m[2],m[3],-int(m[4])),[]).append((int(m[5]),m[6],f))
h=int(sys.argv[3]) if len(sys.argv)>3 else 420; ims=[]
per=int(sys.argv[4]) if len(sys.argv)>4 else 4
for k in sorted(rows):
  r=[]
  for n,name,f in sorted(rows[k]):
    i=Image.open(f).convert('RGB'); i=i.resize((int(i.width*h/i.height),h)); ImageDraw.Draw(i).text((4,4),f'{k[0]} {k[1]} gl{-k[2]} {name}',fill=(255,0,0)); r.append(i)
  ims+=[r[i:i+per] for i in range(0,len(r),per)]
W=max(sum(i.width+4 for i in r) for r in ims); o=Image.new('RGB',(W,(h+4)*len(ims)),(200,0,200))
for y,r in enumerate(ims):
  x=0
  for i in r: o.paste(i,(x,y*(h+4))); x+=i.width+4
o.save(sys.argv[1])
