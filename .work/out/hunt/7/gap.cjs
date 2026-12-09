const fs=require('fs');const D=process.argv[2]||'closed';const m=new Map(),H=new Map()
for(const f of fs.readdirSync(D)){const d=f.replace('.json','').replace('glass-','');const j=JSON.parse(fs.readFileSync(D+'/'+f))
for(const [h,t,w,sw,n,g,dy] of j.gap){const k=`h${h} ${t?'text':'only'} icon${w} pen${sw}`+(t?` gap${g} dy${dy}`:'');if(!m.has(k))m.set(k,new Set());m.get(k).add(d+'~'+(n.match(/"([^"]*)"/)||[])[1]?.slice(0,14))}
for(const [h,w,fill,n] of j.h){const k=h+(fill?' fill':' -');if(!H.has(k))H.set(k,new Set());H.get(k).add(d+'~'+(n.match(/"([^"]*)"/)||[])[1]?.slice(0,14)+'~'+w)}}
const p=(m,c)=>{for(const [k,s] of [...m].sort((a,b)=>parseFloat(a[0].replace('h',''))-parseFloat(b[0].replace('h',''))||(a[0]<b[0]?-1:1))){const u=new Map();for(const x of s){const c=x.split('~')[0].split('-').slice(0,2).join('-');if(!u.has(c))u.set(c,x)}console.log(k,'('+s.size+')',[...u.values()].slice(0,c).join(' | '))}}
p(m,7);console.log('\nHEIGHTS');p(H,7)
