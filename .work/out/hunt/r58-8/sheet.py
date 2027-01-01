import sys,glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/*.png'));a,b=int(sys.argv[2]),int(sys.argv[3]);fs=fs[a:b];c=int(sys.argv[4]) if len(sys.argv)>4 else 3
im=[Image.open(f).convert('RGB') for f in fs];w=1950//c;h=int(w*im[0].height/im[0].width)
o=Image.new('RGB',(w*c,h*((len(im)+c-1)//c)),'red')
for i,x in enumerate(im):o.paste(x.resize((w-4,h-4)),((i%c)*w,(i//c)*h))
o.save(sys.argv[1]+'/../sheet.png')
