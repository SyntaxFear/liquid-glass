import sys
from PIL import Image, ImageDraw
# sheet.py out dir names... (cols 5)
out,d,H,*n=sys.argv[1:]; H=int(H); ims=[]
for x in n:
    try: i=Image.open(f'w/{d}/{x}.png').convert('RGB')
    except Exception as e: print(x,e); continue
    ims.append((x,i.crop((0,0,min(i.width,392),min(i.height,H)))))
W=max(i.width for _,i in ims)+8; C=5; R=-(-len(ims)//C)
S=Image.new('RGB',(W*min(C,len(ims)),R*(H+16)),(200,0,200)); D=ImageDraw.Draw(S)
for k,(x,i) in enumerate(ims):
    X,Y=(k%C)*W,(k//C)*(H+16); D.rectangle((X,Y,X+W,Y+15),fill=(255,255,0)); D.text((X+2,Y+2),x,fill=0); S.paste(i,(X,Y+16))
S.save(out)
