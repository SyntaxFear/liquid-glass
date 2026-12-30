import sys
from PIL import Image
n=sys.argv[1];box=tuple(map(int,sys.argv[2:6]));z=float(sys.argv[6]) if len(sys.argv)>6 else 1
a=[Image.open(f'{n}-{k}.png').convert('RGB').crop(box) for k in 'ab']
w,h=int(a[0].width*z),int(a[0].height*z);o=Image.new('RGB',(2*w+10,h),(255,0,255))
for i,x in enumerate(a):o.paste(x.resize((w,h)),(i*(w+10),0))
o.save('side.png')
