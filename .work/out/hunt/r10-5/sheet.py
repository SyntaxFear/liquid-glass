# python3 sheet.py out.png cols width maxh files...  (label = mode/demo)
import sys
from PIL import Image, ImageDraw, ImageFont
out,cols,w,mh=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); fs=sys.argv[5:]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14); ims=[]
for f in fs:
    i=Image.open(f).convert('RGB'); i=i.resize((w,int(i.height*w/i.width))) if i.width!=w else i; i=i.crop((0,0,w,min(i.height,mh))); ims.append((f.split('/')[-1][:-4].replace('glass-',''),i))
colsY=[0]*cols; pl=[]
for n,i in ims:
    c=colsY.index(min(colsY)); pl.append((c*(w+6),colsY[c],n,i)); colsY[c]+=i.height+24
S=Image.new('RGB',(cols*(w+6),max(colsY)),(190,0,190)); D=ImageDraw.Draw(S)
for x,y,n,i in pl: D.rectangle((x,y,x+w,y+18),fill=(255,255,0)); D.text((x+4,y+1),n,fill=0,font=F); S.paste(i,(x,y+18))
S.save(out)
