const fs=require('fs'),H=require('./h.cjs'),D=H.D
module.exports=async({open,browser})=>{const t0=Date.now()
for(const id of H.ids){const f=`${D}/walk/${id}.txt`;if(fs.existsSync(f))continue;if(Date.now()-t0>80000){console.log('MORE');break}
 const L=[];let p;try{p=await H.withRec(open,browser,id);const c=await p.context().newCDPSession(p)
 fs.writeFileSync(`${D}/ax/${id}.txt`,(await H.tree(p,c)).join('\n'))
 const start=await p.evaluate(()=>__take());for(const e of start)L.push('   start '+e.join(' | '))
 await p.evaluate(()=>{window.__seen=new Map()})
 for(let i=0;i<40;i++){await p.keyboard.press('Tab');await p.waitForTimeout(170)
  const r=await p.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const n=__seen.get(e);if(n!==undefined)return{again:n};__seen.set(e,__seen.size);const b=e.getBoundingClientRect();let hidden='';for(let q=e;q;q=q.parentElement)if(q.getAttribute('aria-hidden')==='true')hidden='ARIA-HIDDEN';
   const cx=b.x+b.width/2,cy=b.y+b.height/2,on=b.width&&cx>=0&&cy>=0&&cx<innerWidth&&cy<innerHeight;const top=on&&document.elementFromPoint(cx,cy);
   return{box:[b.x,b.y,b.width,b.height].map(Math.round).join(','),ring:__ring(e).slice(0,3),hidden,off:!on,slot:e.dataset.slot||''}})
  if(!r){L.push('-- body (end)');break}if(r.again!==undefined){L.push('-- again '+r.again);break}
  L.push(`${i} ${await H.focusAx(c)} [${r.box}] ${r.slot} ${r.ring.length?'':'NO-RING'} ${r.hidden} ${r.off?'OFFSCREEN':''}`)
  for(const e of await p.evaluate(()=>__take()))if(e[1]!=='FOCUS')L.push('      '+e.join(' | '))}
 }catch(e){L.push('ERR '+e.message.slice(0,200))}
 fs.writeFileSync(f,L.join('\n'));await p?.context().close()}}
