import glob,sys
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]));W=1500;page=Image.new('RGB',(W,1500),(200,0,200));d=ImageDraw.Draw(page);x=y=rh=0
for f in fs:
  im=Image.open(f).convert('RGB')
  if im.width>330 or im.height>200:
    k=max(.35,min(330/im.width,200/im.height));im=im.resize((int(im.width*k),int(im.height*k)))
  im=im.crop((0,0,min(330,im.width),min(200,im.height)));w=max(im.width,90)+6
  if x+w>W:x=0;y+=rh;rh=0
  d.text((x+2,y),f.split('/')[-1].replace('glass-','').replace('.png','').replace('-basic','')[:int(w/6)],fill=(255,255,255));page.paste(im,(x,y+12));x+=w;rh=max(rh,im.height+16)
page.crop((0,0,W,min(1500,y+rh))).save(sys.argv[2])
