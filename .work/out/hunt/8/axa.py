import json,glob,re,collections
W='button link textbox searchbox combobox slider spinbutton checkbox radio switch tab menuitem listbox menu dialog alertdialog grid tree treeitem radiogroup toolbar tablist navigation region progressbar meter article table image figure'.split()
emp=collections.defaultdict(collections.Counter);dup=[];seen=set();grp=collections.Counter()
imgdup=collections.defaultdict(set)
for f in sorted(glob.glob('ax/*.json')):
  i=f[3:-5]; N=json.load(open(f))
  for k,(d,r,n,desc,p) in enumerate(N):
    if r in W and not n.strip(): emp[r][i]+=1
    if r=='group' and not n.strip(): grp[i]+=1
    w=n.strip()
    toks=w.split()
    if len(toks)>=2 and len(w)<200:
      for L in range(len(toks)//2,0,-1):
        hit=[s for s in range(len(toks)-2*L+1) if toks[s:s+L]==toks[s+L:s+2*L] and len(' '.join(toks[s:s+L]))>2]
        if hit:
          t=(i,r,w[:80])
          if t not in seen: seen.add(t);dup.append(t)
          break
    if desc and desc.strip()==w and w: dup.append((i,r,'DESC=NAME '+w[:60]))
    if r in('image','img') and w:
      # next few static texts equal
      for d2,r2,n2,_,_ in N[max(0,k-4):k+8]:
        if r2=='StaticText' and n2.strip()==w: imgdup[i].add(w)
for r in emp: print('EMPTY',r,dict(emp[r]))
print('unnamed groups',dict(grp))
print('DUP');[print('  ',x) for x in dup]
print('IMG=TEXT');[print('  ',k,sorted(v)[:4]) for k,v in imgdup.items()]
