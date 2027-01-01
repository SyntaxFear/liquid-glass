import re,sys
t=open('/home/user/liquid-glass/src/docs/content.ts').read()
for s in sys.argv[1:]:
    m=re.search(r"\{\s*slug: '%s'"%s,t)
    if not m: print('NO',s); continue
    r=t[m.end():m.end()+20000]
    n=re.search(r"\n  \{\s*slug: '",r); r=r[:n.start()] if n else r
    c=re.search(r"code: `(.*?)(?<!\\)`",r,re.S); print('#####',s); print(c.group(1)[:1500] if c else '')
