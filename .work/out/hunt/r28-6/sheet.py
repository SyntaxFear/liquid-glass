import sys
from PIL import Image
out, *names = sys.argv[1:]
ims = [Image.open(n) for n in names]
s = Image.new('RGB', (sum(i.width for i in ims), max(i.height for i in ims)), 'white')
x = 0
for i in ims:
    s.paste(i, (x, 0))
    x += i.width
s.save(out)
