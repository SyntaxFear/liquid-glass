import sys;from PIL import Image
P='/home/user/liquid-glass/.work/out/hunt/r39-5/pics/'
import os
ims=[Image.open(P+a+".png").convert("RGB") for a in sys.argv[2:] if os.path.exists(P+a+".png")]
h=int(sys.argv[1]);ims=[m.resize((m.width*h//m.height,h)) for m in ims]
o=Image.new('RGB',(sum(m.width+8 for m in ims),h),'red');x=0
for m in ims:o.paste(m,(x,0));x+=m.width+8
o.save(P+'sheet.png')
