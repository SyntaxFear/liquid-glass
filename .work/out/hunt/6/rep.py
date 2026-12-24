import json,glob,collections,sys
R={}
for f in glob.glob('c-*.json'):
  th=f.split('-')[1]
  for k,v in json.load(open(f)).items(): R[(th,k)]=v
print(len(R))
for x in (0,1):
  print('==== forced opposite tone' if x else '==== at rest')
  for (th,k),v in sorted(R.items(),key=lambda z:(z[0][1],z[0][0])):
    if ('|x' in k)!=bool(x): continue
    seen=set()
    for o in v:
      if x and not o['host']: continue
      big = o['fs']>=24 or (o['fs']>=18.66 and int(o['fw'])>=700)
      if o['c']<(3 if big else 4.5) and not o['disabled'] and not o['pic']:
        key=(o['raw'],o['bg'],o['op'],o['path'])
        if key in seen: continue
        seen.add(key); print(th[0],k.replace('glass-','').replace('-basic',''),'|',o['t'],'|',o['c'],o['col'],'on',o['bg'],'op',o['op'],o['fs'],'PH' if o['ph'] else '',o['path'])
