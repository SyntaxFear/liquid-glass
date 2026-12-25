const {S,stage}=require('./h.cjs')
module.exports=async({open,ok})=>{
 for(const theme of ['light','dark']){let q=await open('zz-r3',{theme,deviceScaleFactor:3,height:900}); await stage(q,`zz-${theme}.png`)
  const w=await q.locator('[data-glass-chip]').evaluateAll(a=>a.map(e=>e.getBoundingClientRect().width)); ok('chip: same width on and off',[0,3,6].every(i=>Math.abs(w[i]-w[i+1])<.1),w.map(x=>x.toFixed(1)).join())
  if(theme==='light'){console.log(JSON.stringify(await q.locator('[data-glass-chip]').evaluateAll(a=>a.slice(0,8).map(e=>{const c=e.getBoundingClientRect(),b=e.firstElementChild.getBoundingClientRect(),t=e.querySelector('.truncate').getBoundingClientRect();return [c.y,c.height,b.y,b.height,t.y,t.height].map(x=>+x.toFixed(2)).join()}))))
   await q.locator('[data-glass-chip] button').first().focus()} await q.context().close()
  q=await open('glass-aspect-ratio-loading',{theme}); await q.getByRole('button',{name:'Load again'}).click(); await q.waitForTimeout(700); await stage(q,`aspect-${theme}.png`); await q.context().close()
  q=await open('glass-chip-basic',{theme,deviceScaleFactor:2}); await stage(q,`chip-${theme}.png`); await q.context().close()
 }
}
