import re,sys
t=open('/home/user/liquid-glass/src/docs/content.ts').read()
for s in sys.argv[1:]:
    m=re.search(r"^  \{\n?\s*slug: '%s',"%s,t,re.M) or re.search(r"\{\s*slug: '%s'"%s,t)
    if not m: print('NO',s); continue
    n=re.search(r"\n  \},?\n|\n  \{\s*slug: '",t[m.end():]); print(t[m.start():m.end()+n.end()][:9000])
