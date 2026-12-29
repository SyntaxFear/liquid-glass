from PIL import Image
import glob
fs=sorted(glob.glob('/tmp/r31-1-*.png')); ims=[Image.open(f).convert('RGB') for f in fs if 'sheet' not in f]; print(fs)
for i in ims: i.thumbnail((640,640))
rows=[ims[k:k+3] for k in range(0,len(ims),3)]
c=Image.new('RGB',(max(sum(i.width for i in r) for r in rows),sum(max(i.height for i in r) for r in rows)),'red'); y=0
for r in rows:
  x=0
  for i in r: c.paste(i,(x,y)); x+=i.width
  y+=max(i.height for i in r)
c.save('/tmp/r31-1-sheet.png')
