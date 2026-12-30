const f=(n)=>JSON.parse(require('fs').readFileSync(__dirname+'/'+n)); const w=process.argv[2]; const a=f(`parts-${w}.json`), b=f(`parts-p${w}.json`), seen={}
for (const o of b) { const m=a.find((q)=>q.place===o.place&&q.c===o.c); for (const k in o.r) { const x=m.r[k],y=o.r[k]; if (x.x!==y.x||x.r!==y.r||x.h!==y.h||x.y!==y.y) (seen[`${o.place} "${o.c}"  x${x.x} r${x.r} h${0} -> x${y.x} r${y.r}`]??=[]).push(k) } }
for (const k in seen) console.log(k,':',seen[k].join(','))
