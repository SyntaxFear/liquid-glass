import sys
from PIL import Image
for f in sys.argv[1:]:
    i=Image.open(f'pic/ants{f}.png').convert('RGB')
    for n,y in zip(('attr','class','run','runattr','svgclass','gclass'),range(72,700,112)):
        v=[i.getpixel((x,y))[1] for x in range(110,240)];print('PASS' if max(v)-min(v)>20 else 'FAIL',f or 'main',n,'dashed under glass',max(v)-min(v))
