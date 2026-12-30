# sheet.py out.png in... : pictures side by side
import sys
from PIL import Image
i=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
i=[x.crop((0,0,min(x.width,560),x.height)) for x in i]
o=Image.new('RGB',(sum(x.width for x in i),max(x.height for x in i)),'white');X=0
for x in i: o.paste(x,(X,0));X+=x.width
o.save(sys.argv[1])
