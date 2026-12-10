import json,collections,sys
A=json.load(open(sys.argv[1]));W=set('button link textbox searchbox combobox slider spinbutton checkbox radio switch tab menuitem menuitemcheckbox menuitemradio option listbox menu dialog alertdialog grid table tree treeitem radiogroup toolbar tablist navigation region progressbar meter article image img figure group form tabpanel menubar'.split())
emp=collections.defaultdict(set);dom=collections.defaultdict(set);tw=set();roles=collections.Counter()
for i,S in A.items():
  for st,s in S.items():
    for d in s['dom']:
      dom[d].add(i+'/'+st)
    N=s['out']
    for d,r,n,de,p in N:
      roles[r]+=1
      if r in W and not n.strip(): emp[r+' ['+p+']'].add(i+'/'+st)
      if de.strip() and de.strip()==n.strip(): tw.add((i,r,n[:60]))
    # siblings with the same name & role under same depth for buttons
    c=collections.Counter((r,n) for d,r,n,de,p in N if r in('button','link','slider','textbox') and n)
    for (r,n),k in c.items():
      if k>1: tw.add((i,st,r,n[:60],k))
print(roles)
for r in sorted(emp): print('EMPTY',r,sorted(emp[r])[:12],len(emp[r]))
for d in sorted(dom): print(d[:330],'|',sorted(dom[d])[:4],len(dom[d]))
for t in sorted(tw,key=str): print('TWIN',t)
