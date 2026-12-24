# copy.py [slug…]: each page's registry item in an empty project (Vite's react-ts tsconfig), its md code blocks as files, tsc
import re,glob,os,json,sys,subprocess,shutil
R='/home/user/liquid-glass';P=R+'/.work/trees/docs2/.output/public';W='/tmp/claude-0/s/327986534439/scratchpad/cp'
TS={"compilerOptions":{"target":"es2023","lib":["ES2023","DOM","DOM.Iterable"],"module":"esnext","types":["vite/client"],"skipLibCheck":True,"moduleResolution":"bundler","allowImportingTsExtensions":True,"verbatimModuleSyntax":True,"moduleDetection":"force","noEmit":True,"jsx":"react-jsx","strict":True,"noUnusedLocals":True,"noUnusedParameters":True,"erasableSyntaxOnly":True,"noFallthroughCasesInSwitch":True,"noUncheckedSideEffectImports":True,"paths":{"@/*":["./src/*"]}},"include":["src"]}
HOOKS='useState useRef useEffect useMemo useCallback useId useLayoutEffect useTransition'.split()
def wrap(c):
    if re.search(r'^export default',c,re.M): return c
    imps=re.findall(r'^import .*?(?:from )?[\'"][^\'"]+[\'"];?$',c,re.M|re.S);b=c
    for i in imps: b=b.replace(i,'',1)
    head='\n'.join(imps);h=[x for x in HOOKS if re.search(r'\b'+x+r'\b',b) and not re.search(r'\b'+x+r'\b',head)]
    if h: head+="\nimport { %s } from 'react'"%', '.join(h)
    parts=re.split(r'\n\s*\n',b.strip());st=[];jsx=[]
    for p in parts:
        q=re.sub(r'^\s*(//.*\n)+','',p+'\n').strip()
        if q.startswith(('<','{/*')) or (jsx and not re.match(r'(const|let|function|export|type|await|//|async)\b',q) and p.startswith((' ','<','}'))): jsx.append(p)
        else: st.append(p)
    j='\n\n'.join(jsx)
    j=re.sub(r'^//.*$','',j,flags=re.M)
    return head+'\n'+'\n\n'.join(s for s in st if re.match(r'\s*(//.*\n)*\s*(export )?(function|type|interface)',s))+'\nexport async function U() {\n'+'\n\n'.join(s for s in st if not re.match(r'\s*(//.*\n)*\s*(export )?(function|type|interface)',s))+'\nreturn <>\n'+j+'\n</>\n}\n'
slugs=sys.argv[1:] or [os.path.basename(f)[:-3] for f in sorted(glob.glob(P+'/docs/*.md'))]
for s in slugs:
    md=open(f'{P}/docs/{s}.md').read();it=re.search(r'/r/([\w-]+)\.json',md)
    it=it.group(1) if it and os.path.exists(f'{P}/r/{it.group(1)}.json') and s!='ai' else 'liquid-glass'
    d=W+'/'+s;shutil.rmtree(d,True);os.makedirs(d+'/src')
    os.symlink(R+'/node_modules',d+'/node_modules');json.dump(TS,open(d+'/tsconfig.json','w'))
    item=json.load(open(f'{P}/r/{it}.json'))
    for f in item['files']:
        p=d+'/src/'+f['target'];os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(f['content'])
    # what the visitor sees on the page: the Examples are hidden on the site
    ex=re.search(r'(?ms)^## Examples$.*?(?=^## (?:Usage|API|Acc|Install|Your|[A-Z])[^\n]*$|\Z)',md)
    for n,m in enumerate(re.finditer(r'```tsx\n(.*?)\n```',md,re.S)):
        hid='h' if ex and ex.start()<m.start()<ex.end() else 'p'
        full=re.search(r'^export default',m[1],re.M)
        open(f'{d}/src/{hid}{n}{"demo" if full else "snip"}.tsx','w').write(wrap(m[1]))
    o=subprocess.run([R+'/node_modules/.bin/tsc','-p',d,'--pretty','false'],capture_output=True,text=True).stdout
    L=[l for l in o.split('\n') if 'error' in l]
    for l in L: print(s,l.replace('src/','')[:330])
    print(s,'item',it,'errors',len(L),flush=True)
