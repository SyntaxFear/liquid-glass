const {S,contrast,stage}=require('./h.cjs'); const T=process.env.TAG
module.exports=async({open,ok})=>{
 await Promise.all(['light','dark'].map(async theme=>{
  let p=await open('glass-alert-glass',{theme}); await p.waitForTimeout(800)
  for(const t of ['Strong wind on the lake','The upper path is open again']) console.log(T,theme,t,JSON.stringify(await contrast(p,p.getByText(t))))
  // (Words as long as the row: they end over the cream.)
  for(const t of ['The upper path is open again','The boats stay in until Thursday morning.']){await p.getByText(t).evaluate(e=>{e.textContent='MMMMMMMM MMMMMMMMM MMMMMMMM MMMMM';e.id='long'}); await p.waitForTimeout(900); console.log(T,theme,'over the cream',t,JSON.stringify(await contrast(p,p.locator('#long')))); await p.locator('#long').evaluate((e,t)=>{e.textContent=t;e.id=''},t)}
  await stage(p,`${T}-alert-${theme}.png`); await p.context().close()
  p=await open('glass-listbox-basic',{theme,deviceScaleFactor:2}); await p.locator('[role=listbox]').evaluate(e=>e.scrollTop=26); await p.waitForTimeout(700); await stage(p,`${T}-listbox-${theme}.png`); await p.context().close()
 }))
 await Promise.all(['light','dark'].map(async theme=>{
  const p=await open('glass-top-loading-bar-basic',{theme,deviceScaleFactor:3}); await p.getByRole('button',{name:'Guides'}).waitFor(); await p.waitForTimeout(1500)
  await p.getByRole('button',{name:'Guides'}).click(); await p.waitForTimeout(3600)
  await p.getByRole('button',{name:'Trips'}).click(); await p.waitForTimeout(700)
  const r=await p.locator('[role=progressbar]').boundingBox(); await p.screenshot({path:S+`${T}-bar-${theme}.png`,clip:{x:r.x,y:r.y-8,width:r.width,height:44}}); await p.context().close()
 }))
}
