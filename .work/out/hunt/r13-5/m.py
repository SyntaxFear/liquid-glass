import sys
from PIL import Image
o,H,*f=sys.argv[1:]; H=int(H); ims=[]
for x in f:
    i=Image.open(f's/{x}.png').convert('RGB')
    for y in range(0,i.height,H): 
        c=i.crop((0,y,i.width,min(i.height,y+H)))
        if i.height-y>60: ims.append(c)
S=Image.new('RGB',(sum(i.width+8 for i in ims),H),(200,0,200)); X=0
for i in ims: S.paste(i,(X,0)); X+=i.width+8
S.save(o); print(o,S.size)
