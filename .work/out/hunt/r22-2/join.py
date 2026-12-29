import sys
from PIL import Image
a=[Image.open(f) for f in sys.argv[2:]]; im=Image.new('RGB',(sum(i.width for i in a)+10*len(a),max(i.height for i in a)),'red'); x=0
for i in a: im.paste(i,(x,0)); x+=i.width+10
im.save(sys.argv[1])
