import sys
from PIL import Image
out,cols,s=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]); ims=[Image.open(f+'.png').convert('RGB') for f in sys.argv[4:]]
ims=[i.resize((int(i.width*s),int(i.height*s))) for i in ims]; w=max(i.width for i in ims)+8; h=max(i.height for i in ims)+8
S=Image.new('RGB',(w*cols,h*((len(ims)+cols-1)//cols)),'magenta')
for k,i in enumerate(ims): S.paste(i,((k%cols)*w,(k//cols)*h))
S.save(out+'.png')
