import json,sys
rows=[]
for f in sys.argv[1:]:
  for l in open(f):
    d=json.loads(l); prev={}
    if d.get('err'): print('ERR',d['id'],d['err'][:80])
    for s in d['steps']:
        t=s.get('extra')
        if not t: continue
        R=[r[1] for r in s['rows'] if r[1]]
        if s['name']=='hover' and R: prev[t['i']]=(R[0],R[-1])
        if s['name']=='down' and R:
            h=prev.get(t['i']); a=h[1] if h else R[0]; b=R[-1]
            sc=b[0]/a[0] if a[0] else 0; hs=b[5]/a[5] if a[5] else 0
            css=[x['props'][0] for x in s['log']]
            hv=h and h[0][4]!=h[1][4]
            rows.append((d['id'].replace('glass-','').replace('-basic',''),t['n'][:44],t['slot'],t['h'],'pick' if t['pick'] else 'item' if t['item'] else '', 'glass' if t['inGlass'] else 'plain','self' if t['self'] else '', round(sc,3),round(hs,3),'hov' if hv else '-', 'bg' if a[4]!=b[4] else '-',max(r[6] for r in R),max(r[7] for r in R),b[2],','.join(sorted(set(css)))[:40]))
for r in rows: print(*r,sep=' | ')
