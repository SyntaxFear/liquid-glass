const fs=require('fs'),cp=require('child_process')
const c=fs.readFileSync('src/docs/content.ts','utf8')
const files=cp.execSync("ls .work/new/*.tsx .work/new/round*/*/*.tsx .work/out/hunt/r[234]*-*/*.tsx",{shell:'/bin/bash',maxBuffer:1e8}).toString().trim().split('\n').map(f=>[f,fs.readFileSync(f,'utf8')])
for(const s of process.argv.slice(2)){const i=c.indexOf(`    slug: '${s}'`);let j=c.indexOf("\n    slug: '",i+10);const b=c.slice(i,j);
const rows=[...b.matchAll(/\{ name: '([^']+)', type: (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")/g)];const nm=b.match(/name: '(Glass\w+)'/)[1]
const fs2=files.filter(f=>f[1].includes(nm));console.log('##',s,nm,fs2.length)
console.log(rows.map(r=>{const p=r[1].split(' ').pop().replace(/[^\w-]/g,'');const re=new RegExp('(?<![\\w-])'+p+'(?=[=:?\\s/>}(,])');return r[1]+':'+fs2.filter(f=>{ if(!r[1].includes(' ')){const m=[...f[1].matchAll(new RegExp('<'+nm+'\\b([\\s\\S]{0,1500}?)(/>|\\n\\s*>)','g'))];return m.some(x=>re.test(x[1]))}return re.test(f[1])}).length}).join('  '))}
