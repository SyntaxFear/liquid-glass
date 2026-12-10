# every prop name of a table: is it a word in the component's files? every GlassX in the prose of a page: is it exported by the item?
import re,glob,os,json
R='/home/user/liquid-glass';P=R+'/.work/trees/docs2/.output/public'
allsrc=''.join(open(f).read() for f in glob.glob(R+'/src/components/liquid-glass/**/*.ts*',recursive=True))
exp=set(re.findall(r'export (?:default )?(?:async )?(?:const|function|class|type|interface) (\w+)',allsrc))|set(re.findall(r'\b(\w+)\b',' '.join(re.findall(r'export (?:type )?\{([^}]*)\}',allsrc))))
for f in sorted(glob.glob(P+'/docs/*.md')):
    s=os.path.basename(f)[:-3];t=open(f).read()
    rp=f'{P}/r/{s}.json'
    if not os.path.exists(rp): continue
    files=json.load(open(rp))['files'];src=''.join(x['content'] for x in files)
    # own names: everything but the engine
    for l in t.split('\n'):
        if l.startswith('| `'):
            c=[x.strip() for x in re.split(r'(?<!\\)\|',l)[1:-1]];n=c[0].strip('`')
            for w in re.findall(r'[A-Za-z_][\w-]*',re.sub(r'\([^)]*\)','',n)):
                if w in('UI','SDK','rest'):continue
                if not re.search(r'(?<![\w])'+re.escape(w)+r'(?![\w])',src): print('PROP',s,n,'->',w)
    for w in set(re.findall(r'\b(Glass[A-Z]\w+|use[A-Z]\w+|create[A-Z]\w+)\b',re.sub(r'```.*?```','',t,flags=re.S))):
        if w not in exp and not re.search(r'\b'+w+r'\b',src): print('NAME',s,w)
