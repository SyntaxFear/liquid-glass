// With a thumb on the phone
module.exports = async ({ open, ok, settle }) => {
  let p = await open('app/AtHome', { width:390, height:844, touch:true, nogl:true }); let L=require('./lib.js')(p,ok,settle)
  const cdp=await p.context().newCDPSession(p)
  const drag=async(x,y,x2,y2,ms=300,hold=0)=>{const n=Math.max(3,Math.round(ms/16));await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});if(hold)await settle(p,hold);for(let i=1;i<=n;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+(x2-x)*i/n,y:y+(y2-y)*i/n}]});await settle(p,14)}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
  const shot=(n)=>p.screenshot({path:`${__dirname}/t-${n}.png`})
  const over=async(n)=>{const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok('no wider: '+n,o<=0,o)}
  const go=async(name)=>{await p.evaluate(()=>scrollTo(0,0));await p.getByRole('button',{name:'Menu'}).tap();await settle(p,800);await p.getByRole('link',{name}).last().tap();await settle(p,1100)}
  if(!process.env.SKIP){
  await L.step('card', async()=>{
    await p.getByRole('button',{name:'Add a card'}).tap(); await settle(p,800); const d=p.getByRole('dialog')
    await d.getByLabel('Name on the card').fill('Levan'); await d.getByPlaceholder('1234 1234 1234 1234').tap(); await p.keyboard.type('378282246310005',{delay:25}); await p.keyboard.type('127',{delay:25}); await shot('card'); console.log(JSON.stringify(await d.locator('input').evaluateAll(a=>a.map(i=>i.value))))
    // turns the phone in the middle
    await p.setViewportSize({width:844,height:390}); await settle(p,700); await shot('cardland'); await p.keyboard.type('1234',{delay:25}); console.log(JSON.stringify(await d.locator('input').evaluateAll(a=>a.map(i=>i.value))), await L.focus()); await p.setViewportSize({width:390,height:844}); await settle(p,600)
    console.log(JSON.stringify(await p.evaluate(()=>window.meta)))
    const f=d.locator('input'); await f.nth(2).tap(); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace'); await p.keyboard.type('0828',{delay:25}); await settle(p,200); console.log(JSON.stringify(await f.evaluateAll(a=>a.map(i=>i.value))), await L.focus()); await p.keyboard.type('1234'); await p.keyboard.press('Enter'); await settle(p,1300)
    ok('Amex added by the return key', await L.vis('Amex ending 0005'), JSON.stringify((await L.got('card')).at(-1))); await over('home'); await shot('home')
  })
  await L.step('island', async()=>{
    await p.evaluate(()=>{window.pay('€9.90')}); await settle(p,900); await p.evaluate(()=>scrollTo(0,300)); await settle(p,400); await shot('isl')
    await p.getByRole('button',{name:'Payment to Market Hall'}).tap(); await settle(p,700); await shot('isl2')
    await p.evaluate(()=>window.ring()); await settle(p,900); await shot('isl3'); ok('call takes over', await p.getByRole('button',{name:'Answer'}).isVisible())
    await p.getByRole('button',{name:'Decline'}).tap(); await settle(p,900); ok('payment is back', /9.90/.test(await p.locator('[aria-label="Live activities"]').innerText()))
    await p.getByRole('button',{name:'Payment to Market Hall'}).tap(); await settle(p,600); await p.touchscreen.tap(195,700); await settle(p,700); ok('press outside shuts', !(await p.getByRole('button',{name:'Stop payment'}).isVisible()))
    await p.getByRole('button',{name:'Payment to Market Hall'}).tap(); await settle(p,600); await p.getByRole('button',{name:'Stop payment'}).tap(); await settle(p,1300); ok('stopped', (await L.got('stop payment')).length===1)
  })}
  await L.step('spend', async()=>{
    await go('Spending'); await over('spend'); await p.getByRole('button',{name:/^Month/}).tap(); await settle(p,700); await shot('month'); const pane=p.getByRole('dialog').last(); await pane.locator('button',{hasText:/^Feb/}).first().tap(); await settle(p,800); ok('Feb', (await L.store()).month==='2026-02')
    const tm=p.getByRole('slider',{name:/Spent this month/}); const b=await tm.boundingBox(); await p.touchscreen.tap(b.x+100,b.y+150); await settle(p,600); console.log(await tm.getAttribute('aria-valuetext')); await shot('tm')
    await drag(b.x+60,b.y+100,b.x+300,b.y+110,500); await settle(p,300); console.log('read along', await tm.getAttribute('aria-valuetext')); await p.touchscreen.tap(300,140); await settle(p,400); ok('put away', await p.evaluate(()=>window.tile)===null)
    const y0=await p.evaluate(()=>scrollY); await drag(200,b.y+200,205,b.y-100,250); await settle(p,900); ok('a finger up scrolls', await p.evaluate(()=>scrollY)>y0+100, await p.evaluate(()=>scrollY)); ok('and reads nothing', await p.evaluate(()=>window.tile)===null, await p.evaluate(()=>window.tile))
    const T=p.getByRole('treegrid'); await T.getByRole('row').filter({hasText:'Travel'}).first().tap(); await settle(p,600); await T.getByRole('row').filter({hasText:'Tram'}).first().getByRole('checkbox').tap(); await settle(p,200); ok('ticked', JSON.stringify(await p.evaluate(()=>window.ticked))==='["tram"]')
    const tb=await T.getByRole('row').filter({hasText:'Travel'}).first().boundingBox(); await drag(330,tb.y+20,80,tb.y+22,300); await settle(p,900); await shot('tt'); ok('still ticked and open', (await L.store()).open.includes('travel'))
    await p.setViewportSize({width:844,height:390}); await settle(p,900); await over('spend land'); await shot('spland'); await p.setViewportSize({width:390,height:844}); await settle(p,700); await over('spend back')
  })
  await p.done()
}
