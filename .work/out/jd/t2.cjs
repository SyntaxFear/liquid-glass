const S=__dirname+'/',B='table >> xpath=../..'
module.exports=async({open,browser})=>{
 console.log(browser.version())
 const pics=[]
 const clip=async(p,n,c)=>{await p.screenshot({path:S+n+'.png',clip:c})}
 for(const theme of ['light','dark']){
  let p=await open('zz-table',{theme,deviceScaleFactor:3,height:900})
  for(let i=0;i<2;i++) await p.locator(B).nth(i).evaluate(e=>e.scrollTo(130,410)); await p.waitForTimeout(2500)
  const r=await p.locator(B).first().boundingBox(), r2=await p.locator(B).nth(1).boundingBox()
  const z=(q,n)=>Promise.resolve()
  await clip(p,'z-bare-tl-'+theme,{x:r.x-14,y:r.y-14,width:180,height:100}); await clip(p,'z-bare-tr-'+theme,{x:r.x+r.width-120,y:r.y-14,width:140,height:100}); await clip(p,'z-bare-bl-'+theme,{x:r.x-14,y:r.y+r.height-80,width:180,height:100})
  await clip(p,'z-pan-tl-'+theme,{x:r2.x-14,y:r2.y-14,width:180,height:100}); await clip(p,'z-pan-tr-'+theme,{x:r2.x+r2.width-120,y:r2.y-14,width:140,height:100}); await clip(p,'z-pan-bl-'+theme,{x:r2.x-14,y:r2.y+r2.height-80,width:180,height:100})
  console.log(theme,await p.evaluate(()=>[...document.querySelectorAll('[data-glass-tone]')].map(e=>e.dataset.glassTone).join()))
  await p.context().close()
  p=await open('glass-table-basic',{theme,deviceScaleFactor:3,width:760}); await p.locator(B).evaluate(e=>e.scrollTo(0,75)); 
  for(const t of [0,300,1500]){await p.waitForTimeout(t);console.log(theme,t,await p.evaluate(()=>getComputedStyle(document.querySelector('table').nextElementSibling.firstElementChild).opacity))}
  const h=await p.locator(B).boundingBox(); await clip(p,'z-head-'+theme,{x:h.x-14,y:h.y-14,width:420,height:110}); await p.context().close()
  p=await open('glass-table-columns',{theme,phone:true,deviceScaleFactor:3}); await p.locator(B).evaluate(e=>e.scrollTo(120,0)); await p.waitForTimeout(2000); const c=await p.locator(B).boundingBox(); await clip(p,'z-col-'+theme,{x:c.x-10,y:c.y+c.height-130,width:190,height:150}); await p.context().close()
 }
 const L=require('../../tools/lib.cjs'),fs=require('fs')
 for(const t of ['light','dark']) await L.montage(browser,S+'z-'+t+'.png',2,640,fs.readdirSync(S).filter(f=>f.startsWith('z-')&&f.endsWith('-'+t+'.png')).map(f=>[f,S+f]))
}
