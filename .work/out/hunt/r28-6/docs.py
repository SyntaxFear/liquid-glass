import re,sys
t=open('/home/user/liquid-glass/src/docs/content.ts').read()
for s in sys.argv[1:]:
    m=re.search(r"slug: ['\"]"+s+r"['\"]",t); n=re.search(r"\n    slug: ",t[m.end():])
    b=t[m.start():m.end()+n.start()]
    b=re.sub(r"\{ name: '","- ",b); b=re.sub(r"', (type|default|description): ['\"]"," | ",b); b=re.sub(r"\{ type: 'p', text: ","",b)
    print('#######',b)
