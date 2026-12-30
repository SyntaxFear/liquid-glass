const w=process.argv[2], place=process.argv[3]
for (const o of JSON.parse(require('fs').readFileSync(__dirname+'/parts-'+w+'.json'))) { if (place && o.place!==place) continue
 const g={}; const f=o.r['f reffill'], h=o.r['h refhug']
 for (const [k,v] of Object.entries(o.r)) { if (k.includes('ref')) continue; const ref=k[0]==='f'?f:h; const bad=[]
  if (v.d!==ref.d) bad.push('d '+v.d+'/'+ref.d); if (v.d==='none') { if(bad.length) (g[bad.join(' ')]??=[]).push(k.slice(2)); continue }
  if (v.pos!==ref.pos && !(ref.pos==='static'&&v.pos==='relative') ) bad.push('pos '+v.pos+'/'+ref.pos)
  if (k[0]==='f') { if (Math.abs(v.x-ref.x)>1||Math.abs(v.r-ref.r)>1) bad.push(`x${v.x} r${v.r}/x${ref.x} r${ref.r}`) }
  else { if (v.x<-1||v.r<-1) if(!(ref.x<-1||ref.r<-1)) bad.push(`out x${v.x} r${v.r}/x${ref.x} r${ref.r}`); if (Math.abs((v.x-v.r)-(ref.x-ref.r))>3 && Math.abs(v.x-ref.x)>1&&Math.abs(v.r-ref.r)>1) bad.push(`at x${v.x} r${v.r}/x${ref.x} r${ref.r}`) }
  if (v.m!==ref.m && !/auto/.test(o.c)) bad.push('m '+v.m+'/'+ref.m)
  if (bad.length) (g[bad.join(' ')]??=[]).push(k.slice(2)) }
 if (Object.keys(g).length) { console.log(`# ${o.place} "${o.c}"`); for (const [b,k] of Object.entries(g)) console.log('   ',b,':',k.join(' ')) } }
