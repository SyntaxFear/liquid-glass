const {S,contrast,stage}=require('./h.cjs')
const blue=async(p,png)=>p.evaluate(async png=>{const i=new Image();i.src='data:image/png;base64,'+png;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,c.height>>1,c.width,1).data,on=k=>d[k+2]>200&&d[k]<130;const runs=[];for(let k=0;k<c.width;k++){if(on(k*4)){if(runs.length&&runs.at(-1)[1]===k-1)runs.at(-1)[1]=k;else runs.push([k,k])}}return runs.filter(r=>r[1]-r[0]>3).map(r=>r.map(v=>Math.round(v/c.width*100)).join('-')).join(' ')},png)
module.exports=async({open,ok})=>{
 // Progress: run once to 100 and again, and look at every picture there is time for.
 const p=await open('progress'),helper=await open('zz-r3')
 const track=p.locator('[role=progressbar]').locator('canvas').locator('..')
 const b=await track.boundingBox(); const seen=[]
 for(const round of [1,2]){
  await p.getByRole('button').click(); const t0=Date.now(); let shot=[]
  while(Date.now()-t0<6500){const label=await p.locator('[role=progressbar]').evaluate(e=>[e.getAttribute('aria-valuenow'),document.querySelector('button').textContent].join()); const png=(await p.screenshot({clip:b})).toString('base64'); shot.push([Date.now()-t0,label,png])}
  console.log('--',round,shot.length); for(const [t,l,png] of shot){const r=await blue(helper,png); console.log(t,l,r); seen.push([round,l,r])}
  await p.getByRole('button',{name:'Upload again'}).waitFor()
 }
 const second=seen.filter(([r,l])=>r===2&&l.startsWith('12,'))
 ok('second upload never shows a nearly full bar at 12 %',second.length>0&&second.every(([,,r])=>!r.split(' ').some(x=>x.startsWith('0-')&&+x.split('-')[1]>60)),JSON.stringify(second.map(x=>x[2])))
 await p.context().close()
 for(const theme of ['light','dark']){
  const q=await open('zz-r3',{theme,deviceScaleFactor:3,height:900}); await stage(q,`zz-${theme}.png`)
  const w=await q.locator('[data-glass-chip]').evaluateAll(a=>a.map(e=>e.getBoundingClientRect().width)); ok('chip: same width on and off',[0,3,6].every(i=>Math.abs(w[i]-w[i+1])<.1),w.map(x=>x.toFixed(1)).join())
  const c=q.getByRole('button',{name:'Copy NX-4821'}).nth(1); await c.scrollIntoViewIfNeeded(); await q.keyboard.press('Tab'); await c.focus(); await q.waitForTimeout(250); const r=await c.boundingBox(); await q.screenshot({path:S+`copy-${theme}.png`,clip:{x:r.x-60,y:r.y-14,width:r.width+130,height:r.height+28}})
  await q.context().close()
 }
}
