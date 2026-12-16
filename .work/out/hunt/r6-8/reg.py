import re,glob,os,json,collections
R='/home/user/liquid-glass';P=R+'/.work/trees/docs2/.output/public'
from bs4 import BeautifulSoup
full=open(P+'/llms-full.txt').read()
en=sorted(glob.glob(P+'/docs/*.md'))
print('md in llms-full',sum(open(f).read().strip() in full for f in en),len(en))
print('skill',sum(open(f).read().strip() in open(R+'/skills/liquid-glass/references/components/'+os.path.basename(f)).read() for f in en if os.path.exists(R+'/skills/liquid-glass/references/components/'+os.path.basename(f))))
def rows(t): return [[x.strip() for x in re.split(r'(?<!\\)\|',l)[1:-1]] for l in t.split('\n') if l.startswith('| `')]
strip=lambda t:re.sub(r'```.*?```','',t,flags=re.S)
for f in en:
    a,b=open(f).read(),open(f.replace('/docs/','/tr/docs/')).read()
    ra,rb=rows(a),rows(b)
    if [r[:3] for r in ra]!=[r[:3] for r in rb]: print('ROWS',f)
    if re.findall(r'```.*?```',a,flags=re.S)!=re.findall(r'```.*?```',b,flags=re.S): print('CODE',os.path.basename(f))
    la,lb=[l for l in strip(a).split('\n')],[l for l in strip(b).split('\n')]
    if len(la)!=len(lb): print('LINES',f,len(la),len(lb))
    for x,y in zip(la,lb):
        if x==y and len(x)>12 and not x.startswith(('| ---','#')): print('SAME',os.path.basename(f),x[:120])
        cx,cy=set(re.findall(r'`([^`]+)`',x)),set(re.findall(r'`([^`]+)`',y))
        if cx!=cy: print('TICKS',os.path.basename(f),sorted(cx-cy)[:4],'|',sorted(cy-cx)[:4])
    n=collections.Counter(r[0] for r in ra)
    d=[k for k,c in n.items() if c>1]
    if d: print('DUPROW',os.path.basename(f),d)
regs={os.path.basename(f)[:-5]:json.load(open(f)) for f in glob.glob(P+'/r/*.json')}
idx=regs.pop('registry');print(len(regs),len(idx['items']))
for n,r in regs.items():
    have={f['path'] for f in r['files']}
    for f in r['files']:
        if f['content']!=open(R+'/'+f['path']).read(): print('STALE',n,f['path'])
        if f['target']!=f['path'].replace('src/',''): print('TARGET',f)
        for s in re.findall(r"(?:from\s+|import\s*\(?\s*)['\"]([^'\"]+)['\"]",f['content']):
            if s.startswith('.'):
                b=os.path.normpath(os.path.join(os.path.dirname(f['path']),s))
                if not any(b+e in have for e in('','.ts','.tsx','/index.ts')): print('MISSFILE',n,f['path'],s)
            elif s.split('/')[0] not in('react','react-dom'):
                pk='/'.join(s.split('/')[:2]) if s[0]=='@' else s.split('/')[0]
                if not any(d.startswith(pk+'@') for d in r.get('dependencies',[])): print('MISSDEP',n,f['path'],s)
    i=[x for x in idx['items'] if x['name']==n][0]
    if i['dependencies']!=r['dependencies']: print('IDX',n)
print(collections.Counter(str(r['dependencies']) for r in regs.values()))
print({n:r[k] for n,r in regs.items() for k in('css','cssVars') if k in r})
# prose that speaks of what stands above/below, outside Examples
for f in en:
    t=open(f).read();s=os.path.basename(f)[:-3]
    if s in('slide-to-confirm','tabs','button'):continue
    u=re.sub(r'(?ms)^## Examples$.*?(?=^## (?!#)|\Z)','',strip(t))
    for l in u.split('\n'):
        if re.search(r'\b(example|below|above|demo|preview)s?\b',l,re.I) and not l.startswith('Source'): print('REF',s,l[:260])
