import sys
from PIL import Image
out=sys.argv[1];hs=[];ims=[]
for f in sys.argv[2:]:
  i=Image.open(f).convert('RGB')
  if i.width>900:i=i.resize((i.width*6//10,i.height*6//10))
  ims.append(i)
W=2000;x=y=h=0;pos=[]
for i in ims:
  if x+i.width>W and x: x=0;y+=h+6;h=0
  pos.append((x,y));x+=i.width+6;h=max(h,i.height)
S=Image.new('RGB',(max(p[0]+i.width for p,i in zip(pos,ims)),y+h),'red')
for p,i in zip(pos,ims):S.paste(i,p)
S.save(out)
