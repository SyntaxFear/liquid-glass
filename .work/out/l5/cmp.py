import json
a,b=[json.load(open(f'rest-{t}.json')) for t in ('main','l5')]
n=0
for k in a:
    if a[k]!=b.get(k):
        n+=1; d=[(x,y) for x,y in zip(a[k],b[k]) if x!=y]; print(k,len(a[k]),len(b[k]),d[:3])
print(len(a),'demos',n,'differ')
