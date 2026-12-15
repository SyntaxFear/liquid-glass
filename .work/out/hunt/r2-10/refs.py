import re,glob,html
R='/home/user/liquid-glass/.work/trees/docs/.output/public'
for f in sorted(glob.glob(R+'/docs/*.html')):
    h=open(f,errors='replace').read(); h=h[h.find('<main'):]; h=re.sub(r'<(script|style|pre)[\s\S]*?</\1>',' ',h)
    t=html.unescape(re.sub(r'<[^>]+>',' ',h)); t=re.sub(r'\s+',' ',t)
    for m in re.finditer(r'[^.]{0,120}\b(above|below|this example|the example|examples?|demo|here)\b[^.]{0,80}',t):
        s=m.group(0)
        if re.search(r'(example|demo|(shown|seen|page) (here|above|below)|above\)|below\))',s) : print(f.split('/')[-1],'|',s[-190:])
