import re,glob,os
R='/home/user/liquid-glass'
t=open(R+'/src/docs/content.ts').read()
site=set(re.findall(r"hero: '([^']+)'",t));alld=[os.path.basename(f)[:-4] for f in sorted(glob.glob(R+'/src/docs/demos/*.tsx'))]
used=set(re.findall(r"type: 'demo', id: '([^']+)'",t))|set(re.findall(r"demo\('([^']+)'",t))|set(x for x in alld if "'"+x+"'" in t)
s=[d for d in alld if d in used and d not in site and not d.startswith('glass-carousel')]
open(R+'/.work/out/hunt/r6-8/second.txt','w').write('\n'.join(s));print(len(site),len(s),'not used',[d for d in alld if d not in used]);print(' '.join(s))
