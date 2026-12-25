import sys
from PIL import Image
out,*fs=sys.argv[1:]; W=640
rows=[]
for n in fs:
    a=[Image.open(f'{n}-{w}.png').convert('RGB') for w in('before','after')]
    a=[i.resize((W,int(i.height*W/i.width))) if i.width>W else i for i in a]
    r=Image.new('RGB',(2*W+10,max(i.height for i in a)+8),(200,0,200)); r.paste(a[0],(0,0)); r.paste(a[1],(W+10,0)); rows.append(r)
o=Image.new('RGB',(2*W+10,sum(r.height for r in rows))); y=0
for r in rows: o.paste(r,(0,y)); y+=r.height
o.save(out)
