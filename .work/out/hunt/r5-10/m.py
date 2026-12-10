import sys
from PIL import Image,ImageDraw
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);ims=[]
for f in sys.argv[4:]:
    i=Image.open(f).convert('RGB');ims.append((f,i.resize((w,int(i.height*w/i.width)),Image.LANCZOS)))
rows=[ims[k:k+cols] for k in range(0,len(ims),cols)];o=Image.new('RGB',(cols*(w+4),sum(max(i.height for _,i in r)+16 for r in rows)),'#a4a');d=ImageDraw.Draw(o);y=0
for r in rows:
    for k,(n,i) in enumerate(r): o.paste(i,(k*(w+4),y+14));d.text((k*(w+4)+4,y+1),n,fill='yellow')
    y+=max(i.height for _,i in r)+16
o.save(out,quality=88)
