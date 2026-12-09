const L=(process.env.D||'').split(',').filter(Boolean),T=process.env.T||'light'
module.exports=async({open,ok,browser})=>{
 const lib=require('../../../tools/lib.cjs');const files=[]
 for(const d of L){
  const p=await open(d,{theme:T,width:760,height:640})
  try{
   if(d=='glass-context-menu-basic'){const b=await p.locator('[data-stage]').boundingBox();await p.mouse.click(b.x+b.width/2-60,b.y+b.height/2-90,{button:'right'})}
   else if(d=='glass-command-basic'||/listbox|tree|sidebar|item-basic|table-basic|sortable/.test(d)){}
   else if(d=='glass-tooltip-basic')await p.locator('[data-stage] button').first().hover()
   else if(d=='glass-hover-card-basic')await p.locator('[data-stage] a').first().hover()
   else if(d=='glass-search-basic')await p.locator('[data-stage] input').first().click()
   else{const has=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-stage] [aria-haspopup],[data-stage] [role=combobox]')].filter(e=>e.getBoundingClientRect().width>0)[0];if(e)e.setAttribute('data-hit','');return !!e})
   await p.locator(has?'[data-hit]':'[data-stage] button').first().click({timeout:9000})}
   await p.waitForTimeout(+process.env.WAIT||2600)
   const m=await p.evaluate(()=>[...document.querySelectorAll('[data-hit]')].map(e=>(e.closest('[data-glass-host]')||e).getBoundingClientRect()).map(r=>[r.x,r.y,r.width,r.height].map(Math.round))+' | '+[...document.querySelectorAll('[data-glass-popup]')].map(e=>e.getBoundingClientRect()).map(r=>[r.x,r.y,r.width,r.height].map(Math.round)))
   console.log(d,m)
   const f=`${__dirname}/${d}-${T}.png`;await p.screenshot({path:f});files.push([d,f])
  }catch(e){console.log('ERR',d,e.message.slice(0,150))}
  await p.context().close()
 }
 await lib.montage(browser,`${__dirname}/${process.env.O}-${T}.png`,+process.env.C||4,520,files)
}
