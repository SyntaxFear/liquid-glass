import sys
from PIL import Image
th,out,cols,*n=sys.argv[1:]; cols=int(cols); ims=[]
for x in n:
    try: ims.append(Image.open(f'open/{th}-{x}.png').convert('RGB').crop((200,0,1320,1500)))
    except Exception as e: print(x,e)
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
def tr(i): return i
H=1130; o=Image.new('RGB',(1130*cols,H*len(rows)),(190,0,190))
for r,R in enumerate(rows):
    for c,m in enumerate(R): o.paste(m.crop((0,0,1120,H-10)),(c*1130,r*H))
o.save(out)
