import sys
from PIL import Image
out=sys.argv[1];fs=sys.argv[2:];ims=[Image.open(f).convert('RGB') for f in fs]
H=600;ims=[i.resize((int(i.width*min(1,H/i.height)),int(i.height*min(1,H/i.height)))) for i in ims]
rows=[];r=[];w=0
for i in ims:
  if w+i.width>2000 and r: rows.append(r);r=[];w=0
  r.append(i);w+=i.width+6
rows.append(r)
W=max(sum(i.width+6 for i in r) for r in rows);S=Image.new('RGB',(W,sum(max(i.height for i in r)+6 for r in rows)),'red');y=0
for r in rows:
  x=0
  for i in r:S.paste(i,(x,y));x+=i.width+6
  y+=max(i.height for i in r)+6
S.save(out)
