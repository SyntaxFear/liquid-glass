import json,glob,sys
for f in sorted(glob.glob('rest/*.json')):
    j=json.load(open(f)); 
    if j['sw']>0: print(f,'WIDE',j['sw'])
    for c in j['c']:
        y=c['h'][1]; st=[s[0] for s in j['st'] if s[1]<=y<s[1]+s[2]]
        b=[]
        if not c['vis']: b.append('hidden')
        elif c.get('max',0)==0 : b.append('EMPTY')
        elif 'd' in c and max(map(abs,c['d']))>1.5: b.append('OFF')
        elif 'd' not in c: b.append('noOpaque%s'%c.get('max'))
        if b and '-v' in sys.argv or any(x in('EMPTY','OFF') or x.startswith('no') for x in b): print(f[5:-5],st[:1],b,c['host'],c['h'],c.get('d'),'op',c['op'],'ready',c['ready'],c.get('tone'))
