const a={...require('./cls-1280.json'),...require('./cls-390-320.json')}
const keys=a[Object.keys(a)[0]].slice(1).map(x=>x[0])
for(const w of [1280,390,320]){ for(const box of ['','flex items-start gap-2','flex flex-col','grid grid-cols-3 gap-2']){ console.log('\n##',w,box||'block'); for(const k in a){const [W,b,c]=k.split('|'); if(+W!==w||b!==box)continue; console.log((c||'-').padEnd(24),'page',a[k][0], a[k].slice(1).map(r=>`${r[0]}:${r[1]}/${r[2]}x${r[3]}`).join(' '))}}}
