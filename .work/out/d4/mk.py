import re
s=open('/home/user/liquid-glass/.work/out/hunt/r4-8/scenes/sheet.tsx').read()
s=s[:s.index('class Guard')]
h=s.index('const { useState }');head,b=s[:h],s[h:]
L='Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi'
for w in ["Get started","Try again","Deploy","Slide to send","Archive","Pin","Left<","Send","Copy link","Travel","Day","Address","Gergeti Church","New trip","https://","harbour","Night trains","Hello","Up to 10 MB","Notifications","Remember","Standard","Lisbon","Volume","Gain","Options","More<","File<","Remind me<","Leave trip","Filters<","Your passport ends in April","No trips yet","Uploading","Looking","Operational","New<","Ana Beridze","Customer","Offline maps","Booking","Packed","To do","Direct","Nights","Wednesday","By the water","Ana<","Three days","Take the last","app.ts","Nordwind","Salah","€420 in all","Five prayers","The last evening","Night ferry","Note'","Note\"","Are you at the gate?","Message {","Yesterday","Ask anything","Plan a trip","Who is coming","Just me","Thought about it","Map of the island","NX-4821","3 nights","secret","Trip to","LIS,","Office","Invoices","Wayfare"]:
    b,n=re.subn(r"(?<=[>'\"`]|\} )"+re.escape(w) if False else r"((?:[>'\"]|\{i\} ))"+re.escape(w),lambda m:m.group(1)+L+' '+w,b)
    if not n: print('none',w)
imp="import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'\nimport { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'\nimport { GlassForm } from '@/components/liquid-glass/glass-form'\nimport { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'\n"
imp='\n'.join(l for l in imp.split('\n') if l.split(' from ')[-1] not in head)
head='\n'.join(l for l in head.split('\n') if 'glass-chip' not in l)
imp="import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'\n"+imp
s=imp+'\n'+head+b+open('tail.tsx.txt').read()
open('scenes1.tsx','w').write(s)
