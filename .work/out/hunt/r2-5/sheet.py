import sys
from PIL import Image,ImageDraw
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); fs=sys.argv[4:]
ims=[]
for f in fs:
    m=Image.open(f+'.png').convert('RGB'); m=m.resize((w,int(w*m.size[1]/m.size[0]))); ImageDraw.Draw(m).text((4,4),f,fill='yellow'); ims.append(m)
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
H=sum(max(m.size[1] for m in r)+6 for r in rows); W=Image.new('RGB',(cols*(w+6),H),'magenta'); y=0
for r in rows:
    for i,m in enumerate(r): W.paste(m,(i*(w+6),y))
    y+=max(m.size[1] for m in r)+6
W.save(out+'.png')
