K='/home/user/liquid-glass/.work/trees/chat2/src/'
def ed(f,*rs):
    p=K+(f if '/' in f else 'components/liquid-glass/'+f); s=open(p).read()
    for a,b in rs:
        n=s.count(a); assert n==1,(f,n,a[:120])
        s=s.replace(a,b)
    open(p,'w').write(s)
