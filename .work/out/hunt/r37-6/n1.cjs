// Interrupted
module.exports = async ({ open, ok, settle }) => {
  let p=await open('app/AtHome',{width:1200,height:900,nogl:true}); let L=require('./lib.js')(p,ok,settle)
  const card=()=>p.getByRole('dialog').locator('input').evaluateAll(a=>a.map(i=>i.value))
  await L.step('call in dialog', async()=>{
    await p.getByRole('button',{name:'Add a card'}).click(); await settle(p,600); await p.getByPlaceholder('1234 1234 1234 1234').click(); await p.keyboard.type('55555555'); await p.evaluate(()=>window.ring()); await settle(p,900); console.log('focus',await L.focus()); await p.keyboard.type('55554444'); await p.keyboard.type('11',{delay:20}); await p.screenshot({path:__dirname+'/n-ring.png'}); console.log(JSON.stringify(await card()))
    const a=p.getByRole('button',{name:'Answer',includeHidden:true}); const b=await a.boundingBox(); console.log('answer at',JSON.stringify(b), await p.evaluate(({x,y,width,height})=>{const e=document.elementFromPoint(x+width/2,y+height/2);return e?.outerHTML.slice(0,120)},b)); await p.mouse.click(b.x+b.width/2,b.y+b.height/2); await settle(p,900); console.log('dialog still',await p.getByRole('heading',{name:'Add a card'}).isVisible().catch(e=>e.message.slice(0,50)),'call',(await p.locator('[aria-label="Live activities"]').innerText()).replace(/\n/g,' ')); await p.screenshot({path:__dirname+'/n-ans.png'})
    if(await p.getByRole('dialog').first().isVisible()) console.log(JSON.stringify(await card()))
  }); await p.done()
  // Two accounts, page changed while something is sent; session over
  p=await open('app/AtDocs',{width:1200,height:900,nogl:true}); L=require('./lib.js')(p,ok,settle); await settle(p,1500)
  await L.step('leave while sending', async()=>{
    await p.getByRole('button',{name:'Share'}).click(); await settle(p,900); await p.evaluate(()=>window.ms=1500); await p.getByRole('dialog').getByRole('button',{name:/Levan/}).click(); await settle(p,400); await p.keyboard.press('Escape'); await settle(p,800); ok('Escape shuts while sending', !(await p.getByRole('dialog').count())||!(await p.getByRole('dialog').isVisible())); await p.getByRole('button',{name:'Share'}).click(); await settle(p,900); console.log('again open, old one', (await p.getByRole('dialog').innerText()).replace(/\n/g,' ').slice(0,200)); await settle(p,900); ok('the old answer does not shut the new sheet', await p.getByRole('dialog').isVisible()); await p.keyboard.press('Escape'); await settle(p,700)
    await p.evaluate(()=>window.ms=undefined); await p.getByRole('button',{name:/^From/}).click(); await settle(p,400); await p.getByRole('link',{name:'Spending'}).click(); await settle(p,900); ok('month pane gone with its page', !(await p.locator('[popover]:popover-open').filter({hasText:'Jan'}).count())); ok('Spending', await p.getByRole('heading',{name:'Spending'}).isVisible())
    // a treemap read while the month changes, table row focused
    const tm=p.getByRole('slider',{name:/Spent this month/}); const b=await tm.boundingBox(); await p.mouse.click(b.x+100,b.y+100); await settle(p,300); await p.getByRole('button',{name:/^Month/}).focus(); await p.keyboard.press('Enter'); await settle(p,500); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Enter'); await settle(p,900); console.log('tile',await p.evaluate(()=>window.tile),(await L.store()).month); await p.screenshot({path:__dirname+'/n-sp.png'})
    await p.goBack().catch(()=>{}); 
  }); await p.done()
}
