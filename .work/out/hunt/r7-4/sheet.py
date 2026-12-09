import sys,glob
from PIL import Image,ImageDraw
t=sys.argv[1]; f=sorted(glob.glob(f'us-{t}-*.png')); n=len(f); c=6
o=Image.new('RGB',(320*c,280*((n+c-1)//c)))
d=ImageDraw.Draw(o)
for i,x in enumerate(f):
    o.paste(Image.open(x).convert('RGB').resize((320,280)),((i%c)*320,(i//c)*280)); d.text(((i%c)*320+8,(i//c)*280+4),x[4+len(t):-4],fill='yellow')
o.save(f'used-{t}.png')
