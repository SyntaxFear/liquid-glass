import sys,re
s=open(f'public/docs/{sys.argv[1]}.md').read()
def f(m):
    b=m.group(0)
    return b if len(b)<1400 else b[:160]+'\n…code…\n```'
print(re.sub(r'```tsx.*?```',f,s,flags=re.S))
