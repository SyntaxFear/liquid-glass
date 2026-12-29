import sys
from PIL import Image
out, h, *f = sys.argv[1:]
h = int(h); im = [Image.open(x).convert('RGB') for x in f]; im = [i.resize((int(i.width*h/i.height), h)) for i in im]
s = Image.new('RGB', (sum(i.width+8 for i in im), h), 'red'); x = 0
for i in im: s.paste(i, (x, 0)); x += i.width+8
s.save(out)
