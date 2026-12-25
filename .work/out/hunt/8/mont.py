import json,sys,glob,os
from PIL import Image,ImageDraw
th=sys.argv[1]; out=sys.argv[2]; pred=sys.argv[3]; 
ids=open('../../../ids.txt').read().split()
seen=set(); tiles=[]
for i in ids:
  f=f'walk-{i}-{th}.json'
  if not os.path.exists(f): continue
  for n,s in enumerate(json.load(open(f))['stops']):
    if not s.get('shot'): continue
    btn=any('W 0' in x.replace('rgb(255, 255, 255)','W') and '4px' in x for x in s['rings'])
    if pred=='odd' and btn: continue
    key=(i,s['slot'],s['cls'][:30],s['tag'],s['box'][3])
    if key in seen: continue
    seen.add(key); im=Image.open('shots/'+s['shot']).convert('RGB')
    if im.width>300 or im.height>150: 
      k=min(300/im.width,150/im.height); k=max(k,.4); im=im.resize((int(im.width*k),int(im.height*k)))
    im=im.crop((0,0,min(im.width,300),min(im.height,170)))
    tiles.append((f"{i.replace('glass-','').replace('-basic','')}.{n}",im))
W=1500;x=y=0;rowh=0;pages=[];page=Image.new('RGB',(W,1500),(200,0,200));d=ImageDraw.Draw(page)
for t,im in tiles:
  w=max(im.width,110)+6
  if x+w>W: x=0;y+=rowh;rowh=0
  if y+im.height+16>1500: pages.append(page);page=Image.new('RGB',(W,1500),(200,0,200));d=ImageDraw.Draw(page);x=y=rowh=0
  d.text((x+2,y),t[:int(w/6)],fill=(255,255,255));page.paste(im,(x,y+12));x+=w;rowh=max(rowh,im.height+16)
pages.append(page)
for k,p in enumerate(pages): p.save(f'{out}-{k}.png')
print(len(tiles),len(pages))
