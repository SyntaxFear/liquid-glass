const fs=require('fs');const base=new Set();const K=(k,x)=>k==='corner'?x.n.replace(/"[^"]*"/,'')+x.c:k==='icon'?x.n.replace(/"[^"]*"/,'')+(x.d||''):x.p.replace(/"[^"]*"/,'')+x.d
for(const f of fs.readdirSync('closed')){const j=JSON.parse(fs.readFileSync('closed/'+f));for(const k of ['corner','icon','row'])for(const x of j[k])base.add(k+K(k,x))}
const m=new Map();for(const f of fs.readdirSync('phone').filter(f=>/json/.test(f))){const j=JSON.parse(fs.readFileSync('phone/'+f));for(const k of ['corner','icon','row'])for(const x of j[k]){const q=k+K(k,x).replace(/(TL|TR|BL|BR)$/,'');if(base.has(k+K(k,x)))continue
const line=k==='corner'?`${x.c} R${x.R} r${x.r} gap${x.gap} want${x.want} | ${x.n.slice(0,170)} IN ${x.of.slice(0,60)}`:k==='icon'?JSON.stringify(x).slice(0,300):`d${x.d} ${x.a[0].toFixed(1)}/${x.b[0].toFixed(1)} A ${x.a[1]} || B ${x.b[1]}`
if(!m.has(q))m.set(q,[k,line,new Set()]);m.get(q)[2].add(f.replace('.json','').replace('glass-',''))}}
for(const [k,l,s] of [...m.values()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:[...a[2]][0]<[...b[2]][0]?-1:1))console.log(k,[...s].slice(0,2).join(',')+(s.size>2?'+'+(s.size-2):''),'::',l)
