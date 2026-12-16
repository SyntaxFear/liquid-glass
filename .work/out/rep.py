import sys,json
out=[]
for l in open(sys.argv[1]):
    try: d=json.loads(l)
    except: continue
    if d.get('type')=='assistant':
        t=''.join(c.get('text','') for c in d.get('message',{}).get('content',[]) if isinstance(c,dict) and c.get('type')=='text')
        if len(t)>1400: out.append(t)
open(sys.argv[2],'w').write('\n\n===== LATER REPORT (wins over the one above) =====\n\n'.join(out)); print(sys.argv[2],len(out),'reports')
