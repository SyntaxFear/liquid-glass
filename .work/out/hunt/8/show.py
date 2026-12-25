import json,sys,glob,os
th=sys.argv[1]; ids=sys.argv[2:]
for i in ids:
  f=f'walk-{i}-{th}.json'
  if not os.path.exists(f): print('--',i,'missing');continue
  d=json.load(open(f)); print(f"## {i} stops={len(d['stops'])} loop={d.get('loop',False)} {d.get('err','')}")
  for s in d['stops']:
    r=[x.replace('rgba(0, 0, 0, 0) 0px 0px 0px 0px, ','').replace('3.35544e+07px','full').replace('rgb(50, 145, 255)','BLUE').replace('rgb(255, 255, 255)','W') for x in s['rings']]
    print('  ',(s.get('ax') or ['?'])[0],'|',str((s.get('ax') or ['','?'])[1])[:60],'|',s['tag'],s['slot'][:26],s['box'][2:], 'pop='+s['popup'] if s['popup'] else '', 'exp='+s['exp'] if s['exp'] else '','OFF' if s.get('off') else '', '|| '+' ; '.join(r)[:230] if r else '|| NO RING')
