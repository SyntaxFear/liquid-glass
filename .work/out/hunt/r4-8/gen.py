# registry header: import every needed export by file
import json,re
t=json.load(open('types.json'))['X']
src=open('reg.body').read()
names=sorted(set(re.findall(r'\b(Glass[A-Z]\w+|Switch|Checkbox|RangeSlider|RadioGroup|Progress)\b',src))&set(t))
by={}
for n in names: by.setdefault(t[n]['file'],[]).append(n)
out=["// @ts-nocheck","import * as React from 'react'","import { toast } from '@/components/liquid-glass/glass-toast'"]
for f,ns in sorted(by.items()):
    d='controls/' if not f.startswith('glass-') else ''
    if f=='index.ts': d=''
    out.append(f"import {{ {', '.join(ns)} }} from '@/components/liquid-glass/{d}{f.rsplit('.',1)[0]}'")
open('scenes/sheet.tsx','w').write('\n'.join(out)+'\n'+src)
