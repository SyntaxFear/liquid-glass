from PIL import Image
import sys
ns=sys.argv[2:]; rows=[]
for n in ns:
    a,b=[Image.open(f'{n}-{k}.png').convert('RGB') for k in ('before','after')]
    r=Image.new('RGB',(a.width+b.width+10,max(a.height,b.height)),(200,0,200)); r.paste(a,(0,0)); r.paste(b,(a.width+10,0)); rows.append(r)
S=Image.new('RGB',(max(r.width for r in rows),sum(r.height+10 for r in rows)),(200,0,200)); y=0
for r in rows: S.paste(r,(0,y)); y+=r.height+10
S.save(sys.argv[1])
