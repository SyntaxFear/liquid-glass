import sys
from PIL import Image
# crop.py name x0 y0 x1 y1 zoom -> crop.png (1 over 2)
n,x0,y0,x1,y1,z=sys.argv[1],*map(float,sys.argv[2:7])
a=[Image.open(f'{n}-{k}.png').crop((int(x0),int(y0),int(x1),int(y1))) for k in (1,2)]
w,h=a[0].size; o=Image.new('RGB',(int(w*z),int(h*z*2)+8),(255,0,200))
for i,im in enumerate(a): o.paste(im.convert('RGB').resize((int(w*z),int(h*z)),Image.LANCZOS),(0,i*(int(h*z)+8)))
o.save('crop.png')
