const D=__dirname+'/'
module.exports=async({open})=>{
 const W=(p,id)=>p.evaluate((id)=>{const c=document.querySelector(`[data-case="${id}"]`);return [...c.querySelectorAll('ul')].map(u=>u.parentElement).concat([...c.querySelectorAll('[data-by]')]).map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(x=>Math.round(x*10)/10).join(',')}).join(' | ')},id)
 for(const [scene,ids] of [['sort',['full','wfit','max','flexrow','flexmax','flexauto','flexcol','gridcell','grid2','flex1','bare','ownpad']],['sort2',['gfit','gflex','gflex1','cells','cellsfit','cellsauto','row','rowfit','tall','flexh','two']]]){
  const p=await open('s:1:'+scene,{nogl:true,theme:'dark',width:900,height:900})
  await p.screenshot({path:D+`a-${scene}.png`,fullPage:true})
  for(const id of ids){ const rows=p.locator(`[data-case="${id}"] [data-sortable-row]`); const n=await rows.count()
   for(const k of [0,1]){ if(k>=n)continue; await rows.nth(k).scrollIntoViewIfNeeded(); const before=await W(p,id)
    const g=rows.nth(k).locator('[data-sortable-handle]'); const b=await g.boundingBox(); const x=b.x+b.width/2,y=b.y+b.height/2
    await p.mouse.move(x,y); await p.mouse.down(); await p.mouse.move(x+3,y+6); await p.mouse.move(x+5,y+12,{steps:3}); await p.waitForTimeout(250)
    const held=await W(p,id); await p.mouse.move(x+10,y+60,{steps:5}); await p.waitForTimeout(300); const held2=await W(p,id)
    if(k){await p.keyboard.press('Escape')} await p.mouse.up(); await p.waitForTimeout(900); const after=await W(p,id)
    const left=await p.evaluate(()=>[...document.querySelectorAll('ul')].filter(u=>u.style.minWidth||u.style.overflowAnchor).length+document.querySelectorAll('[data-lifted],[popover],[data-sortable-room]').length)
    console.log(id,k,before===held&&held===held2&&before===after?'same':`\n  b ${before}\n  h ${held}\n  m ${held2}\n  a ${after}`,left?'LEFT '+left:'') } }
  if(scene==='sort2'){ const r=p.locator('[data-case="gone"] [data-sortable-handle]').nth(1); await r.scrollIntoViewIfNeeded(); const b=await r.boundingBox(); await p.mouse.move(b.x+9,b.y+9);await p.mouse.down();await p.mouse.move(b.x+9,b.y+40,{steps:4}); await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent==='toggle').click()); await p.waitForTimeout(300); await p.mouse.up(); await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent==='toggle').click()); await p.waitForTimeout(300); console.log('gone', await W(p,'gone'), await p.evaluate(()=>document.querySelectorAll('[data-lifted],[popover],[data-sortable-room]').length)) }
  await p.context().close() }
}
