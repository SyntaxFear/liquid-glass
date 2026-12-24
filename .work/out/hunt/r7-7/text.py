# HTML against Markdown, EN and TR: every paragraph, list line, code block, prop row
import re,glob,os,html
from bs4 import BeautifulSoup
P='/home/user/liquid-glass/.work/trees/docs2/.output/public'
nz=lambda s:re.sub(r'\s+','',re.sub(r'[`*]','',re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',s)))
tot=0
for loc in ('','/tr'):
  for f in sorted(glob.glob(P+loc+'/docs/*.md')):
    slug=os.path.basename(f)[:-3];h=P+loc+('/docs.html' if slug=='introduction' else f'/docs/{slug}.html')
    s=BeautifulSoup(open(h).read(),'lxml');main=s.select_one('main')
    T=nz(main.get_text());t=open(f).read()
    t=re.sub(r'(?ms)^```.*?^```$',lambda m:m[0].replace('\n## ','\n\x00## '),t)
    if slug not in('slide-to-confirm','tabs','button'): t=re.sub(r'(?ms)^## (Examples|Örnekler)$.*?(?=^## |^```bash|\Z)','',t)
    codes=re.findall(r'```(\w+)\n(.*?)\n```',t,flags=re.S);rest=re.sub(r'```(\w+)\n(.*?)\n```','',t,flags=re.S)
    pres=[p.get_text() for p in main.select('pre')]
    miss=[]
    for l in rest.split('\n'):
        l=l.strip()
        if not l or l.startswith('| ---') or l.startswith('Source:'): continue
        if l.startswith('|'):
            c=[x.strip().replace('\\|','|') for x in re.split(r'(?<!\\)\|',l)[1:-1]]
            if c[0] in('Prop',): continue
            ok=any(nz(r.get_text())==nz(c[0]+c[3]+c[1]+c[2]) for r in main.select('tr'))
            if not ok: miss.append('ROW '+l[:140])
            tot+=1;continue
        x=nz(re.sub(r'^(#+|-|>) ','',l));tot+=1
        if x and x not in T: miss.append(l[:140])
    hc=0
    for lang,c in codes:
        tot+=1
        if nz(c) not in T: hc+=1
    # rows on page and not in md
    print_=miss
    if print_ or 0: print(loc,slug,'MISS',print_)
    if hc: globals().setdefault('H',[]).append((loc,slug,hc,len(codes)))
print(tot);print('code blocks in md, not in the served html',sum(x[2] for x in H),'of',sum(x[3] for x in H));print([x for x in H if x[0]==''][:20])
