import sys
from PIL import Image
for f in sys.argv[1:]:
    im=Image.open(f); n=max(1,round(im.height/1350)); h=im.height/n
    for i in range(n): im.crop((0,int(i*h),im.width,int((i+1)*h)+20)).save(f[:-4]+f'_{i}.png')
    print(f,n)
