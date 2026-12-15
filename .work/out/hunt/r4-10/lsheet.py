import sys,json,os
from PIL import Image,ImageDraw,ImageChops
mode,out,cols,w,start,cnt=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:7])
L=[x for x in json.load(open('hidden.json')) if os.path.exists(f'lab/{mode}/{x}-1.jpg')][start:start+cnt];ims=[]
for f in L:
  a=[Image.open(f'lab/{mode}/{f}-{k}.jpg') for k in '01']
  bot=0
  for i in a:
    g=i.convert('L');W,H=g.size;px=g.load();last=0
    for y in range(H-1,0,-6):
      row=[px[x,y] for x in range(W//8,W*7//8,5)]
      if max(row)-min(row)>25: last=y;break
    bot=max(bot,last)
  bot=min(a[0].height,bot+20)
  for k,i in enumerate(a):
    i=i.crop((0,0,i.width,bot));i=i.resize((w,int(i.height*w/i.width)),Image.LANCZOS);ims.append((f+f' {k}',i))
rows=[ims[k:k+cols] for k in range(0,len(ims),cols)]
o=Image.new('RGB',(cols*(w+4),sum(max(i.height for _,i in r)+16 for r in rows)),'#444');d=ImageDraw.Draw(o);y=0
for r in rows:
  for k,(n,i) in enumerate(r):o.paste(i,(k*(w+4),y+14));d.text((k*(w+4)+4,y+1),n,fill='yellow')
  y+=max(i.height for _,i in r)+16
o.save(out,quality=88);print(o.size,len(L))
