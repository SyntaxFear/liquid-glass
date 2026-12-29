import sys
from PIL import Image
# sheet.py out cols width files...
out,c,w,*fs=sys.argv[1:]; c=int(c); w=int(w)
ims=[Image.open(f).convert('RGB') for f in fs]
ims=[i.resize((w,int(i.height*w/i.width))) for i in ims]
rows=[ims[i:i+c] for i in range(0,len(ims),c)]
H=sum(max(i.height for i in r)+6 for r in rows); s=Image.new('RGB',(c*(w+6),H),'red'); y=0
for r in rows:
  x=0
  for i in r: s.paste(i,(x,y)); x+=w+6
  y+=max(i.height for i in r)+6
s.save(out)
