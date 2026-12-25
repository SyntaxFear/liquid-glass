import sys
from PIL import Image
def L(c):
    f=lambda v:(v/255/12.92 if v/255<=.04045 else ((v/255+.055)/1.055)**2.4); return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])
f,*b=sys.argv[1:]; x,y,w,h=map(int,b); p=sorted(Image.open(f).convert('RGB').crop((x,y,x+w,y+h)).getdata(),key=L)
lo,hi,mid=p[len(p)//100],p[-len(p)//100],p[len(p)//2]; r=lambda a,b:(max(L(a),L(b))+.05)/(min(L(a),L(b))+.05)
print(f,b,'dark',lo,'light',hi,'ground',mid,'contrast %.2f / %.2f'%(r(lo,mid),r(hi,mid)))
