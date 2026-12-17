# the default a row names against the default in the source
import json,re,glob
src={f.split('/')[-1]:open(f).read() for f in glob.glob('/home/user/liquid-glass/src/components/liquid-glass/**/*.ts*',recursive=True)}
P=json.load(open('pages.json'))
C={}
def body(c):
    if c not in C: C[c]=body0(c)
    return C[c]
def body0(c):
    for f,t in src.items():
        m=re.search(r'(?:export )?(?:const|function) '+c+r'\b',t)
        if m:
            return f,t[m.start():m.start()+3500]
    return None,None
n=0
for p in P:
    for b in p['blocks']:
        if b['t']!='props':continue
        for nm,ty,df,de in b['rows']:
            if not df: 
                # a default in the source the docs do not name
                pass
            m=re.match(r'^((?:Glass|[A-Z])\w+)(?: / [A-Z]\w+){0,3} (.+)$',nm); c,k=(m[1],m[2]) if m else (p['name'],nm)
            ks=k.split(' / '); ds=df.split(' / ') if len(ks)>1 and ' / ' in df else [df]*len(ks)
            f,t=body(c)
            if not t: 
                if df: print('NOSRC',p['slug'],c,k,df)
                continue
            for x,d in zip(ks,ds):
                x=x.strip(); d=d.strip()
                mm=re.search(r'[\s{,(]'+re.escape(x)+r'(?:: \w+)? = ((?:\'[^\']*\'|"[^"]*"|[^,\n}]+))',t[:3500])
                s=mm[1].strip() if mm else None
                if s is None and not d: continue
                n+=1
                if (s or '')!=d: print(p['slug'],'|',c+'.'+x,'| docs',d or '-','| source',s or '-')
print(n)
