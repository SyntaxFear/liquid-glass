const fs=require('fs');const dir=__dirname+'/'+(process.argv[3]||'closed');const k=process.argv[2];const m=new Map()
for(const f of fs.readdirSync(dir)){const j=JSON.parse(fs.readFileSync(dir+'/'+f));for(const x of j[k]){let key,line
 if(k==='corner'){key=x.n.replace(/"[^"]*"/,'')+x.c;line=`${x.c} R${x.R.toFixed?.(1)} r${x.r} gap${x.gap} want${x.want} | ${x.n.slice(0,190)} IN ${x.of.slice(0,60)}`}
 if(k==='icon'){key=x.n.replace(/"[^"]*"/,'')+(x.d||'');line=JSON.stringify(x).slice(0,330)}
 if(k==='row'){key=x.p.replace(/"[^"]*"/,'')+x.d;line=`d${x.d} ${x.a[0].toFixed(1)}/${x.b[0].toFixed(1)} A ${x.a[1]} || B ${x.b[1]}`}
 if(!m.has(key))m.set(key,[line,new Set()]);m.get(key)[1].add(f.replace('.json','').replace('glass-',''))}}
for(const [l,s] of [...m.values()].sort((a,b)=>[...a[1]][0]<[...b[1]][0]?-1:1))console.log([...s].slice(0,2).join(',')+(s.size>2?'+'+(s.size-2):''),'::',l)
