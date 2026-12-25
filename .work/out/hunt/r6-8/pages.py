import re,glob,os,json,collections,html
from bs4 import BeautifulSoup
P='/home/user/liquid-glass/.work/trees/docs2/.output/public';O='https://liquidglass.onemorethink.dev'
red={l.split()[0]:l.split()[1] for l in open(P+'/_redirects') if l.strip() and l[0]!='#'}
def f_of(u):
    u=u.rstrip('/') or '/index.html'
    for c in (P+u,P+u+'.html',P+u+'/index.html'):
        if os.path.isfile(c): return c
soups={};files=sorted(glob.glob(P+'/**/*.html',recursive=True))
for f in files: soups[f]=BeautifulSoup(open(f).read(),'lxml')
ids={f:{e['id'] for e in s.select('[id]')} for f,s in soups.items()}
bad=collections.defaultdict(list);ext=collections.Counter();n=0
def chk(src,u):
    global n
    n+=1
    if u.startswith(O): u=u[len(O):] or '/'
    if u.startswith('#'): t,h=src,u[1:]
    elif u.startswith('/'):
        p,_,h=u.partition('#');p=p.split('?')[0]
        t=f_of(p)
        if not t:
            bad['404 '+u+(' (redirect)' if p in red else '')].append(src);return
        if p in red: bad['via redirect '+u].append(src)
    else: ext[u]+=1;return
    if h and t.endswith('.html') and h not in ids[t]: bad['no anchor '+u].append(src)
for f,s in soups.items():
    for e in s.select('a[href],link[href],[src],image[href]'):
        # demo's own placeholder links are inside the stage
        u=e.get('href') or e.get('src')
        if u.startswith(('data:','mailto:','tel:')): continue
        if e.find_parent(class_='bg-stage'):
            if e.name=='a': continue
        chk(f,u)
    d=[k for k,c in collections.Counter(e['id'] for e in s.select('[id]')).items() if c>1]
    if d: bad['dup id '+str(d[:3])].append(f)
    if '/tr' in f.replace(P,'') and s.html.get('lang')!='tr': bad['lang'].append(f)
    for m in s.select('main h1'): pass
    if len(s.select('h1'))!=1: bad['h1 count %d'%len(s.select('h1'))].append(f)
for f in glob.glob(P+'/**/*.md',recursive=True)+[P+'/llms.txt',P+'/llms-full.txt',P+'/sitemap.xml',P+'/robots.txt']:
    t=open(f).read()
    for u in re.findall(re.escape(O)+r'[^\s)\]`"\'<>]*',t): chk(f,u.rstrip('.,:;'))
    t2=re.sub(r'```.*?```','',t,flags=re.S)
    for u in re.findall(r'\]\(([^)]+)\)',t2):
        if not u.startswith('http'): bad['md rel link '+u].append(f)
        elif not u.startswith(O): ext[u]+=1
print('links',n,'pages',len(files))
for k,v in bad.items(): print(k,len(v),[x.replace(P,'') for x in v[:3]])
print(ext)
