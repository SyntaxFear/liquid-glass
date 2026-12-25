import sys,glob,os
from PIL import Image,ImageDraw
mode,out,cols,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);fs=[]
for s in sys.argv[5:]: fs+=sorted(glob.glob(f'tour/{mode}/{s}-[0-9].jpg'))
ims=[]
for f in fs:
    i=Image.open(f);i=i.resize((w,int(i.height*w/i.width)));ims.append((os.path.basename(f)[:-4],i))
rows=[ims[k:k+cols] for k in range(0,len(ims),cols)]
H=sum(max(i.height for _,i in r)+16 for r in rows);o=Image.new('RGB',(cols*(w+4),H),'#444');d=ImageDraw.Draw(o);y=0
for r in rows:
    for k,(n,i) in enumerate(r): o.paste(i,(k*(w+4),y+14));d.text((k*(w+4)+4,y+1),n,fill='yellow')
    y+=max(i.height for _,i in r)+16
o.save(out)
