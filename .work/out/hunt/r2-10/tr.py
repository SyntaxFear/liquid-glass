import re,glob,os,html
R='/home/user/liquid-glass/.work/trees/docs/.output/public'
def segs(f):
    h=open(f).read(); h=re.sub(r'<(script|style|pre|svg)[\s\S]*?</\1>','',h)
    # drop stages
    h=h[h.find('<main'):]
    out=set()
    for t in re.split(r'</?(?:p|li|h1|h2|h3|td|th|figcaption|button|a|div|dt|dd|section|ul|ol|tr)\b[^>]*>',h):
        x=html.unescape(re.sub(r'<[^>]+>','',t)).strip()
        if len(x)>3: out.add(x)
    return out,h
c={}
for f in sorted(glob.glob(R+'/docs/*.html'))+[R+'/index.html',R+'/changelog.html',R+'/sponsors.html',R+'/docs.html']:
    s=f[len(R):]; t=R+'/tr'+s if s!='/index.html' else R+'/tr.html'
    e,_=segs(f); 
    if not os.path.exists(t): print('no tr',s); continue
    k,h=segs(t)
    # text in stages
    same=e&k
    c[s]=same
from collections import Counter
C=Counter(x for v in c.values() for x in v)
for x,n in C.most_common(60): print(n,x[:120])
print('-----')
for x,n in C.most_common():
    if n<120 and len(x)>14 and ' ' in x: print(n,x[:140],[s for s in c if x in c[s]][:3])
