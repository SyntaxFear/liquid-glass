const W=process.argv[2]; const o=JSON.parse(require('fs').readFileSync(__dirname+'/cls-'+W+'.json')); const base={}
const out={}; const say=(k,c,place,m)=>{ (out[k]??={}); (out[k][m]??=[]).push(place+':'+c) }
for(const r of o) for(const k in r.all) if(r.c==='') base[r.width+r.place+k]=r.all[k]
for (const r of o) { if (r.wide>0) console.log('WIDE',r.width,r.place,JSON.stringify(r.c),r.wide)
 for (const k in r.all){ const e=r.all[k], b=base[r.width+r.place+k], c=r.c, q=e.q, col=r.place==='grid'?(q-12)/2:q, small=r.width<640
  const w=(x)=>`${x} `
  if(!c&&(!e.w||!e.h)) say(k,c,r.place,'nothing at rest')
  if (/hidden/.test(c)) { if ((e.d==='none')!==small) say(k,c,r.place,'hidden wrong '+e.d); if(!small&&e.w!==b.w) say(k,c,r.place,`w ${b.w}->${e.w} d ${b.d}->${e.d}`); continue }
  if (!e.h||!e.w) { say(k,c,r.place,'gone'); continue }
  if (!/fixed|absolute/.test(c) && r.place!=='row' && e.w>col+1 && b.w<=col+1) say(k,c,r.place,`wider than place ${e.w}>${col}`)
  if (!/fixed|absolute/.test(c) && r.place!=='row' && e.w>448+1 && /max-w-md/.test(c)) say(k,c,r.place,`over max ${e.w}`)
  if (r.place==='block'){ if (c==='w-full'&&Math.abs(e.w-q)>1) say(k,c,r.place,`w-full ${e.w}/${q}`); if(c==='w-1/2'&&Math.abs(e.w-q/2)>1) say(k,c,r.place,`half ${e.w}/${q}`); if(c==='w-64'&&Math.abs(e.w-256)>1) say(k,c,r.place,`w64 ${e.w}`); if(c==='w-full max-w-sm'&&Math.abs(e.w-Math.min(384,q))>1) say(k,c,r.place,`sm ${e.w}`); if(c==='max-w-md mx-auto'&&Math.abs(e.x-e.r)>2) say(k,c,r.place,`not centred ${e.x} ${e.r} w${e.w}`); if (c==='sm:w-80'&&!small&&Math.abs(e.w-320)>1) say(k,c,r.place,`w80 ${e.w}`)}
  if (/^(mt|mb|my)/.test(c)&&e.mt!=={'mt-4':'16px/','mb-8':'/32px','my-6':'24px/24px'}[c]&&!e.mt.includes({'mt-4':'16px','mb-8':'32px','my-6':'24px/24px'}[c])) say(k,c,r.place,'margin '+e.mt)
  const pos=/^(absolute|fixed|sticky)/.exec(c); if(pos&&e.pos!==pos[1]) say(k,c,r.place,'pos '+e.pos)
  if (/^absolute/.test(c)&&r.place==='block'&&Math.abs(e.r-16)>1) say(k,c,r.place,`right ${e.r} w${e.w}/${q}`)
  if (/^absolute/.test(c)&&(e.w>q+1)) say(k,c,r.place,`abs wide ${e.w}`)
  if (/^fixed/.test(c)&&r.place==='block') say(k,c,r.place,`fixed w${e.w} of ${r.width} h${e.h}/${b.h}`)
  if (c==='opacity-50'&&e.op!=='0.5') say(k,c,r.place,'opacity '+e.op); if(c==='z-10'&&e.z!=='10') say(k,c,r.place,'z '+e.z); if(c==='rounded-xl'&&e.rad!=='12px') say(k,c,r.place,'radius '+e.rad); if(c==='p-6'&&e.pad!=='24px') say(k,c,r.place,'pad '+e.pad); if(c==='text-lg'&&e.fs!=='18px') say(k,c,r.place,'fs '+e.fs)
  if (/^(flex-1|grow)$/.test(c)&&r.place==='row') say(k,c,r.place,`w${e.w}/${q} n${e.n}`)
  if (r.place==='row'&&e.n>1) say(k,c,r.place,`beside out by ${e.n}`)
  if (Math.abs(e.h-b.h)>b.h*0.4+30) say(k,c,r.place,`h ${b.h}->${e.h}`)
 }}
for (const k in out) { console.log('##',k); for (const m in out[k]) console.log('  ',m,' <- ',out[k][m].join(' | ')) }
