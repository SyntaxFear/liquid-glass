import sys
from PIL import Image
pre,n,cols,names=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),sys.argv[4].split(',')
ims=[Image.open(f'{pre}-{i}.png').convert('RGB') for i in names]
h=max(i.height for i in ims); w=ims[0].width; ch=(h+n-1)//n
for k in range(n):
    o=Image.new('RGB',(w*len(ims),ch))
    for j,i in enumerate(ims): o.paste(i.crop((0,k*ch,w,(k+1)*ch)),(j*w,0))
    o.resize((int(o.width*cols),int(ch*cols))).save(f'{pre}-tri{k}.png')
