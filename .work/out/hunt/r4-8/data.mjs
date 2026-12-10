import fs from 'fs'
const c=await import('/home/user/liquid-glass/src/docs/content.ts')
fs.rmSync('snip',{recursive:true,force:true});fs.mkdirSync('snip')
const out=[];let n=0
for(const p of c.PAGES){const rows=[],demos=[p.hero],codes=[]
 for(const b of p.blocks){if(b.type==='props')rows.push(...b.rows);if(b.type==='demo')demos.push(b.id);if(b.type==='code')codes.push(b)}
 out.push({slug:p.slug,name:p.name,group:p.group,hero:p.hero,demos:[...new Set(demos)],codes:codes.map(x=>x.code),titles:codes.map(x=>x.title),rows:rows.map(r=>({name:r.name,type:r.type,def:r.default,desc:r.description.en}))})
 codes.forEach((x,i)=>{fs.writeFileSync(`snip/${p.slug}-${i}.txt`,x.code);n++})}
fs.writeFileSync('pages.json',JSON.stringify(out,null,1));console.log(out.length,'pages',out.reduce((a,p)=>a+p.rows.length,0),'rows',n,'codes')
