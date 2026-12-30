import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob('/tmp/r32-1-'+sys.argv[1]+'*.png')); n=int(sys.argv[2]) if len(sys.argv)>2 else 4; s=int(sys.argv[3]) if len(sys.argv)>3 else 500
c=Image.new('RGB',(n*s,((len(fs)+n-1)//n)*s),'red')
for i,f in enumerate(fs):
  im=Image.open(f).convert('RGB'); im.thumbnail((s-4,s-4)); ImageDraw.Draw(im).text((2,2),f[13:-4],fill='red'); c.paste(im,((i%n)*s,(i//n)*s))
c.save('/tmp/sheet-r32-1.png'); print(len(fs))
