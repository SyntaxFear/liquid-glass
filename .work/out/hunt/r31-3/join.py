import sys
from PIL import Image
out,*n=sys.argv[1:]
im=[Image.open(f'/home/user/liquid-glass/.work/out/hunt/r31-3/g-{x}.png').convert('RGB') for x in n]
o=Image.new('RGB',(sum(i.width for i in im)+8*len(im),max(i.height for i in im)),(255,0,255)); x=0
for i in im: o.paste(i,(x,0)); x+=i.width+8
o.save(f'/home/user/liquid-glass/.work/out/hunt/r31-3/{out}.png')
