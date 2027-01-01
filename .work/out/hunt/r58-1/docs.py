import re,sys
t=open('/home/user/liquid-glass/src/docs/content.ts').read().split('\n')
for s in sys.argv[1:]:
  i=[n for n,l in enumerate(t) if re.search(r"(slug|id): '(glass-)?%s'"%s,l)]
  print('#####',s,i)
  for k in i[:1]:
    j=k+1
    while j<len(t) and not re.match(r"  (  )?\{$|^\]",t[j]) and j-k<140: j+=1
    print('\n'.join(x[:1500] for x in t[k:j]))
