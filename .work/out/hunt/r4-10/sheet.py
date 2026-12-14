import sys,glob,os
from PIL import Image,ImageDraw
# sheet.py mode out cols width start count : pairs rest|used
mode,out,cols,w,start,cnt=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
fs=sorted(set(f[:-6] for f in glob.glob(f'w/{mode}/*-1.jpg')));fs=fs[start:start+cnt]
ims=[]
for f in fs:
  for k in '01':
    i=Image.open(f'{f}-{k}.jpg');i=i.resize((w,int(i.height*w/i.width)),Image.LANCZOS);ims.append((os.path.basename(f)+' '+k,i))
rows=[ims[k:k+cols] for k in range(0,len(ims),cols)]
H=sum(max(i.height for _,i in r)+16 for r in rows);o=Image.new('RGB',(cols*(w+4),H),'#444');d=ImageDraw.Draw(o);y=0
for r in rows:
    for k,(n,i) in enumerate(r): o.paste(i,(k*(w+4),y+14));d.text((k*(w+4)+4,y+1),n,fill='yellow')
    y+=max(i.height for _,i in r)+16
o.save(out,quality=88);print(o.size,len(fs))
