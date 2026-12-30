# look.py out.png cols file… : a sheet, each cut to its stage
import sys
from PIL import Image
n=int(sys.argv[2]);i=[Image.open(f).convert('RGB') for f in sys.argv[3:]]
i=[x.crop((0,0,min(x.width,520),x.height)) for x in i]
W=max(x.width for x in i);H=max(x.height for x in i);R=(len(i)+n-1)//n
o=Image.new('RGB',(W*n,H*R),'white')
for k,x in enumerate(i): o.paste(x,(k%n*W,k//n*H))
o.thumbnail((1900,1900)); o.save(sys.argv[1])
