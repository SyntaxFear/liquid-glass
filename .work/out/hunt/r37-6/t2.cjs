module.exports = async ({ open, ok, settle }) => {
  let p = await open('app/AtDocs', { width:390, height:844, touch:true, nogl:true }); let L=require('./lib.js')(p,ok,settle)
  const cdp=await p.context().newCDPSession(p)
  const drag=async(x,y,x2,y2,ms=300)=>{const n=Math.max(3,Math.round(ms/16));await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});for(let i=1;i<=n;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+(x2-x)*i/n,y:y+(y2-y)*i/n}]});await settle(p,14)}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
  const shot=(n)=>p.screenshot({path:`${__dirname}/t-${n}.png`})
  const over=async(n)=>{const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok('no wider: '+n,o<=0,o)}
  const go=async(name)=>{await p.evaluate(()=>scrollTo(0,0));await settle(p,300);await p.getByRole('button',{name:'Menu'}).tap();await settle(p,800);await p.getByRole('link',{name}).last().tap();await settle(p,1300)}
  await settle(p,2000)
  await L.step('docs', async()=>{
    await p.evaluate(()=>scrollTo(0,400)); await settle(p,500); const r=await p.getByRole('region',{name:'Prices and terms'}).boundingBox(); console.log(JSON.stringify(r))
    for(let i=0;i<3;i++){await drag(200,r.y+r.height-90,200,r.y+60,220); await settle(p,900)} const n=(await L.store()).sheet; ok('leafed by thumb', n>1, n); await shot('pdf')
    await p.locator('[role=toolbar] button').last().tap(); await settle(p,600); await shot('pdfmenu'); console.log((await p.getByRole('menu').innerText()).replace(/\n/g,' | ')); await p.getByRole('menuitem',{name:'Read'}).tap(); await settle(p,900); ok('read from the menu',(await L.got('read')).at(-1)?.body===n,JSON.stringify(await L.got('read')))
    // pinch
    const c={x:200,y:r.y+250}; await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:c.x-30,y:c.y,id:1},{x:c.x+30,y:c.y,id:2}]}); for(let i=1;i<=20;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:c.x-30-i*4,y:c.y,id:1},{x:c.x+30+i*4,y:c.y,id:2}]});await settle(p,14)} await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); await settle(p,1500); console.log('zoom',await p.evaluate(()=>window.zoom),(await L.store()).sheet); await shot('pinch'); ok('page itself not zoomed', await p.evaluate(()=>visualViewport.scale)===1)
    await p.setViewportSize({width:844,height:390}); await settle(p,1500); await over('land'); await shot('pdfland'); await p.setViewportSize({width:390,height:844}); await settle(p,1200); ok('same sheet after turning', (await L.store()).sheet===n,(await L.store()).sheet)
  })
  await L.step('share', async()=>{
    await p.evaluate(()=>scrollTo(0,250)); await p.getByRole('button',{name:'Share'}).tap(); await settle(p,1000); const d=p.getByRole('dialog'); await shot('share'); const g=await d.getByRole('group',{name:'People'}).boundingBox()
    await drag(330,g.y+30,60,g.y+34,250); await settle(p,900); await shot('share2'); await d.getByRole('button',{name:/Tax office/}).tap(); await settle(p,400); await shot('share3'); await settle(p,1500); ok('sent to the last', (await L.got('send')).at(-1)?.body?.to==='tax'); ok('shut', !(await d.isVisible()))
    await p.getByRole('button',{name:'Share'}).tap(); await settle(p,1000); await drag(200,g.y-50,200,830,200); await settle(p,900); ok('pulled down shuts', !(await d.isVisible()))
  })
  await L.step('stories', async()=>{
    await go('Stories'); await over('stories'); await p.getByRole('button',{name:'Play',exact:true}).first().tap(); await settle(p,1200); const row=p.getByRole('button',{name:/^Buying a first flat/}); await row.tap(); await settle(p,900); ok('other song',(await L.store()).song==='e2')
    const b=await row.boundingBox(); await drag(b.x+250,b.y+20,b.x+80,b.y+22,250); await settle(p,900); await shot('swipe'); ok('swipe is no press', (await L.got('listen')).length===2,JSON.stringify(await L.got('listen'))); await p.getByRole('button',{name:/Save for later/}).nth(1).tap(); await settle(p,900); ok('saved',(await L.got('save')).length===1)
    await p.getByRole('button',{name:/^Like/}).tap(); await settle(p,900); ok('like', (await L.got('like')).length===1,JSON.stringify(await L.got('like')))
    const li=p.getByRole('button',{name:/Then go and see/}); await li.scrollIntoViewIfNeeded(); await li.tap(); await settle(p,400); console.log(await p.evaluate(()=>window.audio.current.currentTime), await p.locator('#main [aria-current]').allInnerTexts()); await shot('lyr')
    await p.getByRole('button',{name:'Share'}).tap(); await settle(p,1500); ok('goes on under the sheet', !(await p.evaluate(()=>window.audio.current.paused))); await p.getByRole('dialog').getByRole('button',{name:'Close'}).tap(); await settle(p,800)
  })
  await L.step('dev', async()=>{
    await go('Developers'); await over('dev'); const ta=p.locator('textarea').first(); await ta.tap(); await shot('dev'); const s=await ta.evaluate(e=>getComputedStyle(e).fontSize); ok('16 px letters',s==='16px',s)
    await ta.evaluate(e=>e.setSelectionRange(0,e.value.length)); await p.keyboard.insertText('{"min": 3}'); await settle(p,200); await p.getByRole('button',{name:'Save rule'}).tap(); await settle(p,1000); ok('sent',(await L.got('rule')).at(-1)?.body.rule==='{"min": 3}',JSON.stringify(await L.got('rule')))
    const T=p.getByRole('tree'); await T.scrollIntoViewIfNeeded(); await T.getByRole('treeitem').filter({hasText:'card'}).first().tap(); await settle(p,500); await shot('json'); ok('opened', /last4/.test(await T.innerText())); const b=await T.boundingBox(); await drag(200,b.y+200,200,b.y+20,200); await settle(p,900); console.log('scrolled', (await T.innerText()).replace(/\n/g,' ').slice(0,120))
    await p.setViewportSize({width:844,height:390}); await settle(p,900); await over('dev land')
  })
  await L.step('user', async()=>{
    await p.setViewportSize({width:390,height:844}); await p.evaluate(()=>scrollTo(0,0)); await settle(p,500); await p.getByRole('button',{name:/Nino Kapanadze/}).tap(); await settle(p,700); await shot('user'); await p.getByRole('menuitem',{name:'Sign out'}).tap(); await settle(p,700); ok('signed out', await p.getByRole('button',{name:'Sign in'}).isVisible())
    await p.reload(); await settle(p,800); ok('still out', await p.getByRole('button',{name:'Sign in'}).isVisible())
  })
  await p.done()
}
