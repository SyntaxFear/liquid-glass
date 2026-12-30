for (const w of [1280,390]) for (const o of JSON.parse(require('fs').readFileSync(__dirname+'/parts-'+w+'.json'))) { if(!['block','row','grid'].includes(o.place)) continue; const g={}
 for (const [k,v] of Object.entries(o.r)) { const ref=o.r[k[0]==='f'?'f reffill':'h refhug']; if (k.includes('ref')||v.d==='none') continue
  if (/absolute|fixed/.test(o.c) && ref.pos!=='static' && !/bottom/.test(o.c) && Math.abs(v.y-ref.y)>1) (g['y '+v.y+'/'+ref.y]??=[]).push(k)
  if (/inset-0/.test(o.c) && Math.abs(v.h-ref.h)>1) (g['h '+v.h+'/'+ref.h]??=[]).push(k)
  if (/bottom/.test(o.c)&&ref.pos==='fixed'&&Math.abs(v.y+v.h-ref.y-ref.h)>1) (g['foot '+(v.y+v.h)+'/'+(ref.y+ref.h)]??=[]).push(k) }
 for (const b in g) console.log(w,o.place,o.c,'|',b,':',g[b].join(',')) }
