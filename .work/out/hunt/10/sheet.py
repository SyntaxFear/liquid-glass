import sys,os
from PIL import Image,ImageDraw
theme,start,n,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
ids=[f[:-4] for f in sorted(os.listdir('/home/user/liquid-glass/src/docs/demos')) if f.endswith('.tsx')] if len(sys.argv)<7 else sys.argv[6].split(',')
ids=ids[start:start+n];ims=[]
for d in ids:
    p=f'pics-{theme}/{d}.png'
    if not os.path.exists(p): im=Image.new('RGB',(w,40),(200,0,200))
    else:
        im=Image.open(p).convert('RGB');im=im.resize((w,int(im.height*w/im.width)),Image.LANCZOS)
    c=Image.new('RGB',(w,im.height+14),(255,255,0));c.paste(im,(0,14));ImageDraw.Draw(c).text((3,1),d.replace('glass-',''),fill=(0,0,0));ims.append(c)
H=[14]*cols
H=[0]*cols;pos=[]
for im in ims:
    k=H.index(min(H));pos.append((k*(w+6),H[k]));H[k]+=im.height+6
s=Image.new('RGB',(cols*(w+6),max(H)),(192,0,192))
for im,p in zip(ims,pos): s.paste(im,p)
s.save(f'sheet-{theme}-{start}.png')
