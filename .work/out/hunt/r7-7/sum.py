import json,statistics as s,os,collections
for m in('desk','phone'):
  if not os.path.exists(f'sweep-{m}.jsonl'):continue
  R=[json.loads(l) for l in open(f'sweep-{m}.jsonl')];print('==',m,len(R))
  for k in('load','kb','long','fcp'):
    a=[(r['new'][k],r['old'][k]) for r in R if 'old' in r and 'fail' not in r['new'] and 'fail' not in r['old']];d=sorted(((x-y,r['p']) for (x,y),r in zip(a,[r for r in R if 'old' in r and 'fail' not in r['new'] and 'fail' not in r['old']])),reverse=True)
    print(k,'new',s.median(x for x,_ in a),'old',s.median(y for _,y in a),'max+',d[:4],'max-',d[-3:])
  er=collections.Counter()
  for r in R:
    n=r['new'];o=r.get('old',{})
    if 'fail' in n: print('FAIL',r['p'],n);continue
    if n['over']>0:print('OVER',r['p'],n['over'],o.get('over'))
    if n['cls']>.002:print('CLS',r['p'],n['cls'],o.get('cls'),n['w'][:2])
    for e in n['er']:er[e]+=1
    if n['miss']:print('MISS',r['p'],n['miss'])
  print(er.most_common(8))
