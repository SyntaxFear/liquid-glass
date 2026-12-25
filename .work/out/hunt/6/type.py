import json,glob,collections
D=collections.defaultdict(lambda: collections.defaultdict(set)); C=collections.defaultdict(lambda: collections.defaultdict(set))
for f in glob.glob('c-light-*.json'):
  for k,v in json.load(open(f)).items():
    if '|x' in k: continue
    n=k.replace('glass-','').replace('-basic','')
    for o in v:
      D[(o['fs'],o['fw'])][n].add((o['t'][:14],o['lh'].replace('px',''),o['ls']))
      C[(o['raw'] if o['op']==1 else o['raw']+' @'+str(o['op']))][n].add(o['t'][:14])
for k in sorted(D): print(k,sum(len(x) for x in D[k].values()),'; '.join(f"{n}:"+','.join(f"{t}/{l}{'' if s=='normal' else '~'+s}" for t,l,s in list(x)[:2]) for n,x in list(D[k].items())[:60])[:1500])
print('\nCOLOURS')
for k in sorted(C,key=lambda z:-len(C[z])): print(k,len(C[k]),'; '.join(f"{n}:"+','.join(list(x)[:2]) for n,x in list(C[k].items())[:9])[:420])
