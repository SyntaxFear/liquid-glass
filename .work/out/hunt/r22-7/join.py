import glob,sys
from PIL import Image
D='/home/user/liquid-glass/.work/out/hunt/r22-7/'
fs=sorted(glob.glob(D+'pic-*.png'));ims=[Image.open(f).convert('RGB') for f in fs]
ims=[i.resize((int(i.width*600/i.height),600)) for i in ims]
rows=[ims[i:i+3] for i in range(0,len(ims),3)]
W=max(sum(i.width for i in r) for r in rows);o=Image.new('RGB',(W,600*len(rows)))
for y,r in enumerate(rows):
  x=0
  for i in r:o.paste(i,(x,y*600));x+=i.width
o.save(D+'sheet.png')
import os
[os.remove(f) for f in fs]
