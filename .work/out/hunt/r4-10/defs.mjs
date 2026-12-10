import fs from 'fs';const R='/home/user/liquid-glass/';const D=R+'.work/trees/docs/.output/public/docs/';const K=R+'src/components/liquid-glass/'
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+e.name+'/'):[d+e.name]);const src=walk(K).filter(f=>/tsx?$/.test(f)).map(f=>[f,fs.readFileSync(f,'utf8')])
for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.md'))){const t=fs.readFileSync(D+f,'utf8');const slug=f.slice(0,-3);const own=src.find(([n])=>n.toLowerCase().endsWith('/glass-'+slug+'.tsx')||n.toLowerCase().endsWith('/'+slug.replace(/-/g,'')+'.tsx')||slug==='slider'&&/RangeSlider/.test(n));if(!own)continue
for(const l of t.split('\n').filter(l=>/^\| /.test(l))){const c=l.split(/(?<!\\)\|/).slice(1,-1).map(x=>x.trim());if(c.length<4||/^-+$/.test(c[0])||c[0]==='Prop')continue;const n=c[0].replace(/`/g,'').split(' ').pop(),d=c[2].replace(/^`|`$/g,'');if(!d||d==='-'||d==='—')continue
const comp=/Glass\w+/.exec(c[0])?.[0]
const re=new RegExp(`(?:[{,(]\\s*|\\n\\s*)(?:'[\\w-]+':\\s*|)${n}(?::\\s*\\w+)?\\s*=\\s*([^,\\n}]+)`,'g');const got=[...own[1].matchAll(re)].map(m=>m[1].trim());const q=s=>s.replace(/["“”]/g,"'").replace(/\s/g,'')
if(d==='false'&&!got.some(g=>g==='true'))continue
if(!/^\w[\w-]*$/.test(n))continue;if(!got.length||/ \/ /.test(d))continue;if(!got.some(g=>q(g).startsWith(q(d).slice(0,40))||q(d).startsWith(q(g))))console.log(slug.padEnd(20),c[0],'| doc',d.slice(0,60),'| src',[...new Set(got)].slice(0,4).join(' ~ ').slice(0,140))}}
