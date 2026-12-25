import {PAGES} from '/home/user/liquid-glass/src/docs/content.ts'
import fs from 'fs'
const e=(x)=>typeof x==='string'?x:x?.en
const out=PAGES.filter(p=>p.group==='components').map(p=>({slug:p.slug,hero:p.hero,name:p.name,desc:e(p.description),blocks:p.blocks.map(b=>b.type==='props'?{t:'props',rows:b.rows.map(r=>[r.name,r.type,r.default??'',e(r.description)])}:b.type==='list'?{t:'list',i:b.items.map(e)}:b.type==='code'?{t:'code',c:b.code}:b.type==='when'?{t:'when'}:{t:b.type,x:e(b.text)??b.id})}))
fs.writeFileSync('pages.json',JSON.stringify(out))
let n=0,s=''
for(const p of out){s+=`\n### ${p.slug} ${p.name}\n${p.desc}\n`;for(const b of p.blocks){if(b.t==='props'){for(const r of b.rows){n++;s+=`  ${r[0]} | ${r[1]} | ${r[2]} | ${r[3]}\n`}}else if(b.t==='h')s+=`## ${b.x}\n`;else if(b.t==='list')s+=b.i.map(i=>' * '+i).join('\n')+'\n';else if(b.t==='p'||b.t==='note')s+=b.t+': '+b.x+'\n';else if(b.t==='demo')s+='[demo '+b.x+']\n'}}
fs.writeFileSync('docs.txt',s);console.log(out.length,n,s.length)
