import sys,glob
from PIL import Image
# one tall picture of all sheets of a part
part=sys.argv[1]; fs=[f for f in sorted(glob.glob(part+'-*.png')) if not f.startswith('all-')]
ims=[Image.open(f).convert('RGB') for f in fs]
W=2100
out=[]
for im in ims:
    s=min(1,W/im.width); out.append(im.resize((int(im.width*s),int(im.height*s)))) 
half=[out[0::2],out[1::2]]
for k,h in enumerate(half):
    if not h: continue
    H=sum(i.height for i in h); o=Image.new('RGB',(W,H),(200,0,200)); y=0
    for i in h: o.paste(i,(0,y)); y+=i.height
    o.save(f'all-{part}-{k}.png')
print(fs)
