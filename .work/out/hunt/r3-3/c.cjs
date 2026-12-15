process.env.BARS='1'
const b=(p,n)=>p.getByRole('button',{name:n,exact:true})
const vis = (p)=>p.evaluate(()=>[...document.querySelectorAll('[role=dialog],[role=alertdialog],[data-slot=popover-content]')].filter(e=>e.checkVisibility()&&!e.hasAttribute('data-ending-style')&&getComputedStyle(e).opacity>.9).map(e=>(e.innerText||e.getAttribute('aria-label')||'').slice(0,18).replace(/\n/g,' ')))
module.exports = async ({ open, ok }) => {
  const p = await open('over',{theme:'dark',nogl:true,height:800}); p.setDefaultTimeout(8000)
  for (const n of ['Dialog','Alert','Sheet','Side','Popover','LongDialog','Tour','Window']) {
    await b(p,n).dblclick({delay:20}); await p.waitForTimeout(900); const v=await vis(p); ok('dblclick opens '+n, v.length===1, JSON.stringify(v))
    const dims = await p.evaluate(()=>[...document.querySelectorAll('[data-slot$=backdrop]')].filter(e=>e.checkVisibility()).map(e=>{const r=e.getBoundingClientRect();return [r.left,r.right]}).concat([[innerWidth, document.documentElement.clientWidth]])); console.log(' dims',JSON.stringify(dims))
    if(n==='Window') await p.getByRole('dialog').getByRole('button',{name:'Close'}).click(); else await p.keyboard.press('Escape'); await p.waitForTimeout(800); const w=await vis(p); ok('Escape shuts '+n, w.length===0, JSON.stringify(w))
  }
  const img=p.getByRole('button',{name:'red one'}); await img.scrollIntoViewIfNeeded(); await img.dblclick({delay:20}); await p.waitForTimeout(1200); console.log('lightbox dbl', JSON.stringify(await vis(p))); await p.screenshot({path:__dirname+'/c-lightbox-dbl.png'}); await p.keyboard.press('Escape'); await p.waitForTimeout(700); console.log(await vis(p)); 
  // a click on the dim soon but at another place; then Cancel quickly
  await p.evaluate(()=>scrollTo(0,0)); await b(p,'Dialog').click(); await p.waitForTimeout(150); await p.mouse.click(30,700); await p.waitForTimeout(700); console.log('fast dim elsewhere (should shut)', await vis(p)); await p.keyboard.press('Escape'); await p.waitForTimeout(500)
  await p.context().close()
  const m = await open('glass-command-dialog',{theme:'dark',nogl:true}); await m.locator('button').first().dblclick({delay:20}); await m.waitForTimeout(900); ok('dblclick opens Command', (await vis(m)).length===1)
  const l = await open('glass-lightbox-basic',{theme:'dark',nogl:true}); await l.getByRole('button').first().dblclick({delay:20}); await l.waitForTimeout(1300); console.log('lightbox', await vis(l), await l.evaluate(()=>[...document.querySelectorAll('[role=dialog] img')].map(e=>{const r=e.getBoundingClientRect();return [r.width|0,r.height|0]}).slice(0,3)))
}
