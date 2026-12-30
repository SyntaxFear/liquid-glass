import sys
from PIL import Image
ims=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
c=min(len(ims),4);rows=-(-len(ims)//c)
w=max(i.width for i in ims);h=max(i.height for i in ims)
o=Image.new('RGB',(c*(w+6),rows*(h+6)),'magenta')
for k,i in enumerate(ims):o.paste(i,((k%c)*(w+6),(k//c)*(h+6)))
o.thumbnail((1800,1800));o.save(sys.argv[1])
