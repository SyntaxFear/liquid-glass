const b=(p,n)=>p.getByRole('button',{name:n,exact:true})
module.exports = async ({ open, ok }) => {
  const p = await open('nest',{theme:'dark',height:760}); p.setDefaultTimeout(20000)
  await b(p,'NestSheet').click(); await p.waitForTimeout(1500); await b(p,'AskSheet').click(); await p.waitForTimeout(1500)
  await p.evaluate(()=>{ window.__s=null; new MutationObserver(()=>{const a=document.querySelector('[data-slot=drawer-content]'); if(a?.hasAttribute('data-ending-style')&&!window.__p){ window.__p=1; } }).observe(document.body,{attributes:true,subtree:true}) })
  // held: every animation and the driver slowed: a picture 300 ms after the press
  await b(p,'DiscardSheet').click({noWaitAfter:true}); await p.waitForTimeout(+process.env.AT||250); await p.screenshot({path:__dirname+`/e-nest-${process.env.PATCH==='1'?'after':'before'}.png`}); await p.waitForTimeout(1200); await p.screenshot({path:__dirname+`/e-nest-end.png`})
  if(process.env.PATCH==='1') return
  const l = await open('glass-lightbox-basic',{theme:'dark',reduced:false}); await l.screenshot({path:__dirname+'/e-lb0.png'}); await l.getByRole('button').first().click(); await l.waitForTimeout(2500); await l.screenshot({path:__dirname+'/e-lb1.png'}); await l.keyboard.press('ArrowRight'); await l.waitForTimeout(1500); await l.keyboard.press('Escape'); await l.waitForTimeout(1500); await l.screenshot({path:__dirname+'/e-lb2.png'}); console.log('thumbs', await l.evaluate(()=>[...document.querySelectorAll('[data-stage] img')].map(e=>[getComputedStyle(e).visibility,getComputedStyle(e).opacity])))
}
