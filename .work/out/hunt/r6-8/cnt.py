import re,glob,os
P='/home/user/liquid-glass/.work/trees/docs2/.output/public'
t=0
for f in sorted(glob.glob(P+'/docs/*.html')):
    n=len(re.findall(r'bg-stage',open(f).read().split('<script')[0]));t+=n;print(os.path.basename(f)[:-5],n,end='; ')
print(t)
