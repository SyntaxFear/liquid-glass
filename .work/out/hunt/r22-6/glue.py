import sys,glob,os
from PIL import Image
d='/home/user/liquid-glass/.work/out/hunt/r22-6/'
L=sorted(glob.glob(d+'p-*-light.png'));ims=[(Image.open(a),Image.open(a.replace('light','dark'))) for a in L if os.path.exists(a.replace('light','dark'))]
W=sum(a.width for a,_ in ims);h=max(a.height for a,_ in ims);im=Image.new('RGB',(W,2*h));x=0
for a,b in ims: im.paste(a,(x,0));im.paste(b,(x,h));x+=a.width
im.save(d+'s.png')
for f in glob.glob(d+'p-*.png'): os.remove(f)
