const fs=require('fs')
// demo, optional opener
const L=(process.env.D||'').split(',').filter(Boolean)
const ACT={
 'glass-context-menu-basic':async p=>{const b=await p.locator('[data-stage]').boundingBox();const t=p.locator('[data-stage] [data-slot*=context-menu-trigger],[data-stage] img,[data-stage] [aria-haspopup]').first();const r=(await t.count())?await t.boundingBox():b;await p.mouse.click(r.x+r.width/2,r.y+r.height/2,{button:'right'})},
 'glass-tooltip-basic':async p=>p.locator('[data-stage] button').first().hover(),
 'glass-hover-card-basic':async p=>p.locator('[data-stage] a').first().hover(),
}
module.exports=async({open,ok})=>{
 for(const d of L){
  const p=await open(d,{nogl:true,theme:process.env.T||'light',width:+process.env.W||900,height:+process.env.H||760})
  try{
   const has=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-stage] [aria-haspopup],[data-stage] [role=combobox]')].filter(e=>e.getBoundingClientRect().width>0)[0];if(e)e.setAttribute('data-hit','');return !!e})
   if(ACT[d])await ACT[d](p); else if(has) await p.locator('[data-hit]').click({timeout:3000}).catch(e=>console.log('click',e.message.slice(0,80)))
   else {await p.locator('[data-stage] button').first().click({timeout:3000}).catch(()=>{})}
   await p.waitForTimeout(1300)
   const r=await p.evaluate(()=>{
    const vis=e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2}
    const R=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10)}
    const hit=document.querySelector('[data-hit]');const host=hit&&(hit.closest('[data-glass-host]')||hit)
    const panes=[...document.querySelectorAll('[data-glass-popup],[role=menu],[role=listbox],[role=dialog],[role=alertdialog],[role=tooltip],[data-side]')].filter(vis)
    const top=panes.filter(e=>!panes.some(o=>o!==e&&o.contains(e)))
    const row=e=>{const c=getComputedStyle(e);const svg=[...e.querySelectorAll('svg')].map(s=>Math.round(s.getBoundingClientRect().width)+'@'+getComputedStyle(s).opacity);return `${e.getAttribute('role')||e.tagName} h${R(e)[3]} r${c.borderRadius} px${c.paddingLeft}/${c.paddingRight} ${c.fontSize} w${c.fontWeight} bg${c.backgroundColor.replace(/ /g,'')} op${c.opacity} ${e.hasAttribute('data-highlighted')?'HL ':''}${e.getAttribute('aria-selected')=='true'||e.hasAttribute('data-selected')?'SEL ':''}${e.getAttribute('aria-checked')||''} ${svg.join(' ')} "${e.textContent.slice(0,22)}"`}
    return {host:host&&R(host),panes:top.map(e=>{const c=getComputedStyle(e);const rows=[...e.querySelectorAll('[role=option],[role^=menuitem],[data-glass-item],[role=treeitem]')].filter(vis);const seen=new Set();const out=[];for(const w of rows){const s=row(w);const k=s.replace(/".*/,'');if(!seen.has(k)){seen.add(k);out.push(s)}}
     return {role:e.getAttribute('role'),side:e.dataset.side,rect:R(e),gap:host&&(R(e)[1]-R(host)[1]-R(host)[3]),rad:c.borderRadius,pad:c.padding,font:c.fontSize,maxh:c.maxHeight,rowx:rows[0]&&R(rows[0])[0]-R(e)[0],n:rows.length,rows:out.slice(0,9),seps:[...e.querySelectorAll('[role=separator],[class*="h-px"]')].filter(e=>e.getBoundingClientRect().width>20).slice(0,3).map(s=>R(s).slice(2).join('x')+' '+getComputedStyle(s).backgroundColor+' m'+getComputedStyle(s).margin)}})}
   })
   console.log('\n##',d,JSON.stringify(r.host));for(const q of r.panes){const {rows,...o}=q;console.log(JSON.stringify(o));rows.forEach(x=>console.log('   ',x))}
   if(process.env.S)await p.screenshot({path:`${d}-${process.env.S}.png`})
  }catch(e){console.log('ERR',d,e.message.slice(0,200))}
  await p.context().close()
 }}
