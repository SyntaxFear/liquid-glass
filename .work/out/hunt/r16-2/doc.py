import re,sys
for n in sys.argv[1:]:
    t=open(f'/home/claude/liquid-glass/skills/liquid-glass/references/components/{n}.md').read()
    # drop demos: any code block containing "export default"
    t=re.sub(r'```tsx\n(?:(?!```).)*?export default(?:(?!```).)*?```','[demo]',t,flags=re.S)
    print('#'*20,n);print(t)
