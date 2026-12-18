import sys
from PIL import Image
D='/home/claude/liquid-glass/.work/out/hunt/r18-1/'
out,cols,w,*names=sys.argv[1:]
cols=int(cols);w=int(w)
im=[Image.open(D+n+'.png').convert('RGB') for n in names]
im=[i.resize((w,i.height*w//i.width)) for i in im];h=max(i.height for i in im)
o=Image.new('RGB',(cols*w,((len(im)+cols-1)//cols)*h),'red')
for k,i in enumerate(im):o.paste(i,(k%cols*w,k//cols*h))
o.save(D+out+'.png')
