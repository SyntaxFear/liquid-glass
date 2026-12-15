import sys
from PIL import Image,ImageDraw
out,c,w,*f=sys.argv[1:];c=int(c);w=int(w)
ims=[]
for x in f:
    i=Image.open(x).convert('RGB');i=i.resize((w,int(i.height*w/i.width)));d=ImageDraw.Draw(i);d.text((4,2),x,fill=(255,255,0));ims.append(i)
rows=[ims[k:k+c] for k in range(0,len(ims),c)]
W=c*(w+6);H=sum(max(i.height for i in r)+6 for r in rows);o=Image.new('RGB',(W,H),(200,0,200));y=0
for r in rows:
    for k,i in enumerate(r):o.paste(i,(k*(w+6),y))
    y+=max(i.height for i in r)+6
o.save(out)
