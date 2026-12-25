import sys
from PIL import Image
out,cols,w,*fs=sys.argv[1:];cols=int(cols);w=int(w)
ims=[]
for f in fs:
    i=Image.open(f).convert('RGB');ims.append(i.resize((w,int(i.height*w/i.width))))
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
H=sum(max(i.height for i in r)+6 for r in rows);s=Image.new('RGB',(cols*(w+6),H),(200,0,200));y=0
for r in rows:
    for x,i in enumerate(r): s.paste(i,(x*(w+6),y))
    y+=max(i.height for i in r)+6
s.save(out)
