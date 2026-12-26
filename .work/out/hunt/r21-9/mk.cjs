// The repairs, on copies: scroller-new.tsx, audio-new.tsx
const fs=require('fs'), R='/home/claude/liquid-glass/', now={}
for(const [f,a,b] of require('./faults.cjs')){ const s=now[f]??=fs.readFileSync(R+f,'utf8'); if(s.split(a).length!==2) throw new Error('not once: '+a.slice(0,60)); now[f]=s.replace(a,()=>b)}
for(const f in now) fs.writeFileSync(__dirname+(f.includes('audio')?'/audio-new.tsx':'/scroller-new.tsx'), now[f].replace(/from '\.\//g,"from '@/components/liquid-glass/"))
