import sys
from PIL import Image
out=sys.argv[1]; H=int(sys.argv[2]); ims=[Image.open(f).convert('RGB') for f in sys.argv[3:]]
ims=[i.resize((max(1,int(i.width*H/i.height)),H)) if i.height>H else i for i in ims]
rows=[];row=[];w=0
for i in ims:
    if row and w+i.width>2000: rows.append(row);row=[];w=0
    row.append(i);w+=i.width+8
rows.append(row)
S=Image.new('RGB',(max(sum(i.width+8 for i in r) for r in rows),sum(max(i.height for i in r)+8 for r in rows)),'magenta');y=0
for r in rows:
    x=0
    for i in r: S.paste(i,(x,y));x+=i.width+8
    y+=max(i.height for i in r)+8
S.save(out);print(S.size)
