#!/bin/bash
cd /home/user/liquid-glass
grep -n "['\"/]$1['\"]" src/docs/content.ts | head -5
python3 - "$1" <<'P'
import re,sys
t=open('src/docs/content.ts').read(); s=sys.argv[1]
m=re.search(r"(slug|id): '%s'"%s,t)
print(t[max(0,m.start()-100):m.start()+6500] if m else 'none')
P
tail -n +1 src/docs/demos/glass-$1-*.tsx
