import sys
from PIL import Image
# sheet.py out cols width names...
out,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); ims=[Image.open(f'pic/{n}.png').convert('RGB') for n in sys.argv[4:]]
ims=[i.resize((w,int(i.height*w/i.width))) for i in ims]; h=max(i.height for i in ims); r=-(-len(ims)//c)
s=Image.new('RGB',(c*(w+8),r*(h+8)),'#f0f')
for k,i in enumerate(ims): s.paste(i,((k%c)*(w+8),(k//c)*(h+8)))
s.save(out)
