import sys
from PIL import Image
# crop.py out cols file:x,y,w,h[:label] ... in css px (dpr2)
out,cols,*it=sys.argv[1:]; cols=int(cols); ims=[]
for i in it:
    f,b=i.split(':')[:2]; im=Image.open('rest/'+f+'.png' if '/' not in f and not f.startswith('act') else f+'.png').convert('RGB'); x,y,w,h=[int(float(v)*2) for v in b.split(',')]; ims.append(im.crop((x,y,x+w,y+h)))
W=max(i.width for i in ims); rows=[ims[k:k+cols] for k in range(0,len(ims),cols)]
H=sum(max(i.height for i in r)+8 for r in rows); o=Image.new('RGB',(cols*(W+8),H),(190,0,190)); y=0
for r in rows:
    for k,i in enumerate(r): o.paste(i,(k*(W+8),y))
    y+=max(i.height for i in r)+8
o.save(out); print(o.size)
