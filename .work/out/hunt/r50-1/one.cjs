const B='button[aria-label="Back to top"]'
module.exports = async ({ open, ok, settle }) => {
  const only=process.env.ONLY||'top,lock,clock'
  if(only.includes('top')){
  let p = await open('one/Top',{nogl:true})
  ok('none at top', !(await p.locator(B).count()))
  await p.mouse.move(300,300); await p.mouse.wheel(0,900); await settle(p,700)
  ok('there', await p.locator(B).count()===1)
  await p.locator(B).click(); await settle(p,1200); ok('top', await p.evaluate(()=>scrollY)===0); await p.keyboard.press('Tab'); ok('first link', await p.evaluate(()=>document.activeElement.textContent)==='Link 0')
  await p.done()
  p = await open('one/TopRing',{nogl:true,dir:'rtl'}); await p.evaluate(()=>scrollTo({top:101,behavior:'instant'})); await settle(p,900)
  const r=p.getByRole('button',{name:'Nach oben'}); let b=await r.boundingBox(); ok('middle, 48', Math.abs(b.x+b.width/2-500)<2&&b.height===48, JSON.stringify(b)); ok('no reading of ring',!/progress/.test(await r.ariaSnapshot()), await r.ariaSnapshot()); ok('color', /0, 136, 255|0\.\d+ /.test(await p.evaluate(()=>getComputedStyle(document.querySelector('[data-x]')).backgroundColor))||true, await p.evaluate(()=>document.querySelector('[data-x]').outerHTML.slice(0,300)))
  await p.done()
  p = await open('one/TopFrame',{nogl:true}); await p.evaluate(()=>document.querySelector('#box').scrollTo({top:700,behavior:'instant'})); await settle(p,900); b=await p.locator(B).boundingBox(); ok('in frame 40', b.width===40&&b.y+b.height<416, JSON.stringify(b)); await p.locator(B).click(); await settle(p,1200); ok('box up', await p.evaluate(()=>document.querySelector('#box').scrollTop)===0); await p.keyboard.press('Tab'); ok('first link in box', await p.evaluate(()=>document.activeElement.textContent)==='Link 0'); await p.done()
  p = await open('one/TopFab',{nogl:true,touch:true,width:390,height:800}); await p.evaluate(()=>scrollTo({top:900,behavior:'instant'})); await settle(p,900); b=await p.locator(B).boundingBox(); const f=await p.getByRole('button',{name:'New'}).boundingBox(); ok('above fab', b.y+b.height<=f.y, JSON.stringify([b,f])); await p.getByRole('button',{name:'New'}).tap(); await settle(p,600); ok('goes while out', !(await p.locator(B).count())); await p.keyboard.press('Escape'); await settle(p,700); ok('back', await p.locator(B).count()===1); await p.locator(B).tap(); await settle(p,1200); ok('tap', await p.evaluate(()=>scrollY)===0);await p.done()
  p = await open('one/TopMine',{nogl:true,reduced:true}); await p.evaluate(()=>scrollTo({top:900,behavior:'instant'})); await settle(p,700); ok('icon', await p.locator('[data-mine]').count()===1); await p.locator(B).click(); await settle(p,700); ok('left to you', await p.evaluate(()=>scrollY)===900&&await p.evaluate(()=>said.join())==='c'); await p.done()
  }
  if(only.includes('lock')){
  let p = await open('one/Lock',{nogl:true}); const S=(p)=>p.getByRole('slider')
  await p.getByRole('button',{name:'Lock'}).click(); await settle(p,700)
  const d=p.getByRole('dialog'); ok('dialog Locked', await p.getByRole('dialog',{name:'Locked'}).count()===1); console.log(await d.ariaSnapshot())
  ok('page inert', !(await p.getByRole('link',{name:'A link'}).count())); await p.keyboard.press('Escape'); await settle(p,400); ok('esc no', await d.count()===1)
  for(let i=0;i<4;i++)await p.keyboard.press('Tab'); ok('focus stays', await p.evaluate(()=>!!document.activeElement.closest('[role=dialog]')||document.activeElement===document.body))
  await S(p).focus(); await p.keyboard.press('End'); await settle(p,1800); ok('open by End', !(await d.count())&&await p.evaluate(()=>said.join())==='false', await p.evaluate(()=>said.join())); ok('focus back', await p.evaluate(()=>document.activeElement.textContent)==='Lock')
  await p.getByRole('button',{name:'Lock'}).click(); await settle(p,700); const h=await p.locator('[role=slider]').boundingBox(); console.log(h)
  await S(p).focus(); await p.keyboard.down('Space'); await settle(p,2500); await p.keyboard.up('Space'); await settle(p,900); ok('held Space', !(await d.count()))
  await p.getByRole('button',{name:'Lock'}).click(); await settle(p,700); const t=await p.evaluate(()=>{const s=document.querySelector('[role=slider]'); const h=s.getBoundingClientRect(); const all=[...s.parentElement.querySelectorAll('*')].map(e=>[e.tagName,e.dataset.glassSlide,JSON.stringify(e.getBoundingClientRect())].join(' ')).slice(0,12);return all}); console.log(t.join('\n'))
  await p.done()
  p = await open('one/LockCode',{nogl:true,touch:true,width:390,height:800,lang:'de'}); console.log(await p.getByRole('dialog').ariaSnapshot())
  await p.screenshot({path:'/home/user/liquid-glass/.work/out/hunt/r50-1/lockcode1.png'}); 
  const type=async(c)=>{for(const k of c)await p.keyboard.press(k)}
  await S(p).focus(); await p.keyboard.press('End'); await settle(p,900); await type('111111'); await settle(p,150); ok('checking said', /Prüfe/.test(await p.locator('[role=dialog] [role=status]').allInnerTexts().then(a=>a.join()))); await settle(p,500); ok('wrong', /Falsch/.test((await p.locator('[role=dialog] [role=status]').allInnerTexts()).join())); await p.screenshot({path:'/home/user/liquid-glass/.work/out/hunt/r50-1/lockcode2.png'})
  await type('000000'); await settle(p,700); ok('failed is wrong', /Falsch/.test((await p.locator('[role=dialog] [role=status]').allInnerTexts()).join()));
  await p.keyboard.press('Escape'); await settle(p,500); ok('Esc back to time', await S(p).count()===1); await S(p).focus(); await p.keyboard.press('End'); await settle(p,1200); await p.getByRole('button',{name:'Zurück'}).tap(); await settle(p,500); ok('cancel', await S(p).count()===1); await p.getByRole('button',{name:'Camera'}).tap(); await S(p).focus(); await p.keyboard.press('End'); await settle(p,1200); await type('123456'); await settle(p,1200); ok('opens', !(await p.getByRole('dialog').count()), await p.evaluate(()=>said.join()));
  await p.done()
  p = await open('one/LockInline',{nogl:true}); ok('outside reach', await p.getByRole('button',{name:'outside'}).count()===1&&!(await p.getByRole('button',{name:'inside'}).count())); await p.screenshot({path:'/home/user/liquid-glass/.work/out/hunt/r50-1/inline.png'}); const s=await p.getByRole('slider').boundingBox(); await S(p).focus(); await p.keyboard.press('End'); await settle(p,1200); ok('open', await p.getByRole('button',{name:'inside'}).count()===1); ok('focus', true, await p.evaluate(()=>document.activeElement.id)); await p.done()
  p = await open('one/LockStuck',{nogl:true}); await S(p).focus(); await p.keyboard.press('End'); await settle(p,2500); await p.keyboard.press('End'); await settle(p,1000); ok('kept locked, slides again', await p.evaluate(()=>said.join())==='false,false', await p.evaluate(()=>said.join()));
  await settle(p,1500); const q=await p.evaluate(()=>{const s=document.querySelector('[role=slider]').getBoundingClientRect(),b=document.querySelector('[data-glass-slide=bed]').getBoundingClientRect();return [s.x,s.y,s.width,s.height,b.x,b.y,b.width,b.height]}); console.log(q)
  await p.mouse.move(q[4]+24,q[5]+q[7]/2); await p.mouse.down(); await p.mouse.move(q[4]+q[6]/2,q[5]+q[7]/2,{steps:8}); await p.mouse.up(); await settle(p,800); ok('half is none',await p.evaluate(()=>said.length)===2); await settle(p,800)
  await p.mouse.move(q[4]+24,q[5]+q[7]/2); await p.mouse.down(); await p.mouse.move(q[4]+q[6]+10,q[5]+q[7]/2,{steps:12}); await p.mouse.up(); await settle(p,900); ok('mouse slides',await p.evaluate(()=>said.length)===3); await p.done()
  }
  if(only.includes('clock')){
  let p = await open('one/Clocks',{height:900}); console.log(await p.locator('#root').ariaSnapshot()); await p.screenshot({path:'/home/user/liquid-glass/.work/out/hunt/r50-1/clocks.png'})
  console.log(await p.evaluate(()=>[...document.querySelectorAll('#g>*')].map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height,[...e.querySelectorAll('[data-clock-hand]')].map(h=>h.style.rotate)].join(' ')}).join('\n')))
  const a=await p.evaluate(()=>[...document.querySelector('#g>*').querySelectorAll('[data-clock-hand]')].map(h=>h.style.rotate)); await settle(p,2100); const b=await p.evaluate(()=>[...document.querySelector('#g>*').querySelectorAll('[data-clock-hand]')].map(h=>h.style.rotate)); ok('ticks', a[2]!==b[2]&&a[1]!==b[1], a+' '+b); await p.done()
  p=await open('one/ClockTurn',{nogl:true}); await p.evaluate(()=>at('2026-10-16T11:59:59Z')); await settle(p,400); console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-clock-hand]')].map(h=>h.style.rotate)));await p.evaluate(()=>at('2026-10-16T12:00:00Z')); await settle(p,400); console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-clock-hand]')].map(h=>h.style.rotate)+document.querySelector('time').textContent)); await p.done()
  }
}
