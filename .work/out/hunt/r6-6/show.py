import json,sys
A=json.load(open('ax-main.json'))
for i in sys.argv[1:]:
  i,st=(i.split('/')+['rest'])[:2]
  print('##',i,st)
  for d,r,n,de,p in A[i][st]['out']:
    if r in('RootWebArea','StaticText') and r!='StaticText': continue
    print('  '*d+r,repr(n[:90]),('desc='+de[:70]) if de else '',p[:110])
