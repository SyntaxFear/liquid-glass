import sys;from PIL import Image,ImageDraw
F='/home/user/liquid-glass/.work/out/hunt/r58-4/'
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);ims=[]
for n in sys.argv[4:]:
    i=Image.open(F+n+'.png').convert('RGB');i=i.resize((w,i.height*w//i.width));ImageDraw.Draw(i).text((4,4),n,fill=(255,0,0));ims.append(i)
h=max(i.height for i in ims);r=-(-len(ims)//cols);S=Image.new('RGB',(cols*w,r*h),'white')
for k,i in enumerate(ims):S.paste(i,(k%cols*w,k//cols*h))
S.save(F+out+'.png')
