from PIL import Image;import glob,sys,os
D='/home/user/liquid-glass/.work/out/hunt/r37-5/';n=int(sys.argv[1]);w=int(sys.argv[2])
fs=sorted(glob.glob(D+'g*.png'))
for k in range(0,len(fs),n):
  ims=[Image.open(f).convert('RGB') for f in fs[k:k+n]];ims=[i.resize((w,i.height*w//i.width)) for i in ims]
  o=Image.new('RGB',(n*(w+8),max(i.height for i in ims)),'red')
  for j,i in enumerate(ims):o.paste(i,(j*(w+8),0))
  o.save(D+f's{k//n}.png')
for f in fs: os.remove(f)
