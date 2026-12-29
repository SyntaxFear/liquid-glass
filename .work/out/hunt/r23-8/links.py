import re,os,html,sys
R='/home/user/liquid-glass/.output/public'
P={}
for d,_,fs in os.walk(R):
    for f in fs:
        if f.endswith('.html'):
            s=open(os.path.join(d,f),encoding='utf8').read(); P['/'+os.path.relpath(os.path.join(d,f),R)[:-5]]=(s,set(html.unescape(x) for x in re.findall(r'\bid="([^"]+)"',s)))
bad={}
for p,(s,ids) in P.items():
    for h in re.findall(r'<a\b[^>]*?href="([^"]+)"',s):
        h=html.unescape(h)
        if h.startswith(('http','mailto','data:','blob:','tel:')): continue
        path,_,a=h.partition('#'); path=path.split('?')[0]
        t=p if not path else ('/index' if path=='/' else path.rstrip('/'))
        if t in P:
            if a and a not in P[t][1]: bad.setdefault(('anchor',h),[]).append(p)
        elif not os.path.exists(R+path): bad.setdefault(('none',h),[]).append(p)
for k,v in bad.items(): print(k,len(v),v[:3])
print(len(P),'pages')
# markdown
M=0
for base in (R+'/docs','/home/user/liquid-glass/skills/liquid-glass'):
    for d,_,fs in os.walk(base):
        for f in fs:
            if not f.endswith('.md'): continue
            s=open(os.path.join(d,f),encoding='utf8').read()
            for h in re.findall(r'\]\(([^)\s]+)\)',re.sub(r'```.*?```','',s,flags=re.S)):
                M+=1; q=h.split('#')[0].replace('https://liquidglasskit.vercel.app','')
                if h.startswith('http') and 'liquidglasskit' not in h or not q: continue
                ok=(os.path.exists(R+q) or q.rstrip('/') in P) if q.startswith('/') else os.path.exists(os.path.join(d,q))
                if not ok and q!='/': print('md',f,h)
print(M)
# usage the same in docs, prompt, skill
def codes(s): return [re.sub(r'^\s+','',x,flags=re.M).strip() for x in re.findall(r'^ *```\w*[^\n]*\n(.*?)^ *```',s,flags=re.S|re.M)]
for f in sorted(os.listdir(R+'/docs')):
    if not f.endswith('.md'): continue
    s=open(R+'/docs/'+f).read(); u=s.split('## Usage',1)
    if len(u)<2 : continue
    c=codes(u[1]); 
    if not c: continue
    for n,q in (('prompt',R+'/prompts/'+f),('skill','/home/user/liquid-glass/skills/liquid-glass/references/components/'+f)):
        if not os.path.exists(q): print('missing',n,f); continue
        if c[0] not in codes(open(q).read()): print('differs',n,f)
