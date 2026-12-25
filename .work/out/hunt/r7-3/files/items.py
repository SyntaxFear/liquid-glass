import json,glob,re,os
R='/home/user/liquid-glass/.work/trees/docs2/.output/public/r/'; V='/tmp/claude-0/s/327986534439/scratchpad/p/vite1/src/'
bad=set()
for f in json.load(open(R+'liquid-glass.json'))['files']:
    a=f['content']; b=open(V+f['target']).read()
    code=lambda s: re.sub(r'(?m)^\s*(//.*|/?\*.*)$','',s)
    n=len(re.findall(r'^[^/*\n]*<[^/\n]*\basChild\b',code(a),re.M)); m=len(re.findall(r'^[^/*\n]*<[^/\n]*\basChild\b',code(b),re.M))
    if n!=m: bad.add(f['target'])
print(len(bad),sorted(x.split('/')[-1] for x in bad))
its=[os.path.basename(g)[:-5] for g in glob.glob(R+'*.json')]
hit=[i for i in its if any(f['target'] in bad for f in json.load(open(R+i+'.json')).get('files',[]))]
print(len(hit),'of',len(its),'items', sorted(hit))
