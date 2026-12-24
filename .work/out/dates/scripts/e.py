import sys
f=sys.argv[1]; s=open(f).read()
exec(open(sys.argv[2]).read())
for a,b in R:
    n=s.count(a)
    if n!=1: print('!!',n,a[:90])
    s=s.replace(a,b)
open(f,'w').write(s)
