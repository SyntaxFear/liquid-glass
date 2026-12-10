import json,sys,re,collections
f=sys.argv[1]; G=collections.OrderedDict()
def ez(e):
    e=e.replace(' ','')
    if e.startswith('linear('): 
        return 'SPRING' if e.startswith('linear(00%,0.0945%') else 'linear('+e[7:40]
    return {'cubic-bezier(0.2,0.8,0.2,1)':'EASE','cubic-bezier(0.23,1,0.32,1)':'OUT','cubic-bezier(0.4,0,0.2,1)':'tw'}.get(e,e)
def num(v):
    return re.sub(r'-?\d+(\.\d+)?','#',v)
for l in open(f):
    d=json.loads(l)
    for s in d['steps']:
        for a in s['log']:
            for p,fr,to in zip(a['props'],(a['from'].split('|')+['']*9),(a['to'].split('|')+['']*9)):
                fr=re.sub(r'(\d\.\d\d)\d+',r'\1',fr);to=re.sub(r'(\d\.\d\d)\d+',r'\1',to)
                if p in('scale','opacity','filter'): v=fr+'>'+to
                else: v=''
                k=(p,a['kind'],a['dur'],a['delay'],ez(a['ease']),v if a['kind']!='css' or p=='scale' else '')
                G.setdefault(k,collections.Counter())[d['id'].replace('glass-','').replace('-basic','')+':'+s['name']]+=1
full=len(sys.argv)>2
for k in sorted(G,key=lambda k:(k[0],k[1],-sum(G[k].values()))):
    c=G[k]; comp=sorted({x.split(':')[0] for x in c}); 
    print(k,len(comp),' '.join(list(c)[: 60 if full else 7]))
