import sys
from PIL import Image
im=[Image.open(f).convert('RGB') for f in sys.argv[2:]];w=max(i.width for i in im)
o=Image.new('RGB',(w,sum(i.height+6 for i in im)),'magenta');y=0
for i in im:o.paste(i,(0,y));y+=i.height+6
o.save(sys.argv[1])
