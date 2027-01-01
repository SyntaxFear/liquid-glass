# sheet.py <out> <cols> <png…>: pictures side by side
import sys
from PIL import Image
o,c,f=sys.argv[1],int(sys.argv[2]),[Image.open(x).convert('RGB') for x in sys.argv[3:]]
w,h=f[0].size;r=-(-len(f)//c);s=Image.new('RGB',(w*c,h*r),'white')
for i,x in enumerate(f): s.paste(x,(i%c*w,i//c*h))
s.thumbnail((1950,1950)); s.save(o)
