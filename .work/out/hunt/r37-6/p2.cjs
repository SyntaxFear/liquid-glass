// The props' own behaviour
module.exports = async ({ open, ok, settle }) => {
  let p=await open('props/One',{width:1100,height:900,nogl:true}); let L=require('./lib.js')(p,ok,settle)
  await L.step('one', async()=>{
    ok('form names', await p.evaluate(()=>[...document.querySelectorAll('input[type=hidden][name^=md-]')].map(i=>i.name+'='+i.value).join())==='md-number=5555555555554444,md-expiry=04/29,md-cvc=123')
    await p.getByRole('button',{name:/^md/}).click(); await settle(p,500); const d=p.getByRole('dialog').last(); console.log((await d.innerText()).replace(/\n/g,' ')); await d.getByRole('button',{name:'Leeren'}).click(); await settle(p,500); ok('cleared',await p.evaluate(()=>window.m)===null); await p.getByRole('button',{name:/^ro/}).click(); await settle(p,400); console.log('readonly opens:', await p.getByRole('dialog').count())
    await p.keyboard.press('Escape'); await settle(p,300); await p.getByRole('button',{name:'Row of mine'}).click(); await settle(p,500); console.log('menu',(await p.getByRole('menu').innerText())); await p.keyboard.press('Escape'); await settle(p,400)
    const s=p.getByRole('button',{name:'Save'}); await s.click(); await settle(p,700); console.log(await s.getAttribute('aria-pressed'), (await s.innerText()).slice(-9))
  }); await p.done()
  p=await open('props/Two',{width:1100,height:900,nogl:true}); L=require('./lib.js')(p,ok,settle)
  await L.step('two', async()=>{
    const js=p.getByRole('tree').first(); await js.getByRole('treeitem').filter({hasText:'0'}).filter({hasText:'Teile'}).last().click(); await settle(p,300); ok('json told', JSON.stringify(await p.evaluate(()=>window.open))==='["/items","/items/0"]',JSON.stringify(await p.evaluate(()=>window.open)))
    await p.getByRole('button',{name:/^Three/}).first().click(); await settle(p,700); ok('lyrics told',await p.evaluate(()=>window.t)===12)
    const t=p.getByRole('textbox',{name:'tab'}); await t.click(); await p.keyboard.press('Control+End'); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); await p.keyboard.type('x("'); await settle(p,100); console.log(JSON.stringify(await t.inputValue())); await p.keyboard.press('Control+/'); console.log(JSON.stringify((await t.inputValue()).split('\n').at(-1))); await p.keyboard.press('Alt+ArrowUp'); console.log(JSON.stringify((await t.inputValue()).split('\n').slice(-2)))
    for(let i=0;i<3;i++) await p.keyboard.press('Control+z'); console.log(JSON.stringify((await t.inputValue()).split('\n').slice(-2)))
    const v=await p.locator('.grid').first().evaluate(()=>0)
  }); await p.done()
  p=await open('props/Three',{width:1100,height:900,nogl:true,quiet:true}); L=require('./lib.js')(p,ok,settle); await settle(p,2500)
  await L.step('three', async()=>{
    ok('pages told', await p.evaluate(()=>window.pages)===6); await p.evaluate(()=>window.setZ(9)); await settle(p,900); console.log((await p.getByRole('toolbar').first().innerText()).replace(/\n/g,' ')); await p.getByRole('button',{name:'Repeat'}).or(p.getByRole('button',{name:/repeat/i})).first().click(); await settle(p,200); console.log('rep',await p.evaluate(()=>window.rep))
    await p.getByRole('button',{name:'Hand on'}).click(); await settle(p,900); const d=p.getByRole('dialog'); await p.screenshot({path:__dirname+'/x-sh.png'}); await d.getByRole('button',{name:'Mail'}).click(); await settle(p,700); ok('preventDefault keeps it open',await d.isVisible()&&await p.evaluate(()=>window.kept)===1); await d.getByRole('button',{name:/^Ana/}).click(); await settle(p,1200); ok('own error',await d.getByText('Offline').first().isVisible()); await d.getByRole('button',{name:'Copy number'}).click(); await settle(p,300); console.log('copied',await p.evaluate(()=>window.copied)); await settle(p,1500); if(await d.isVisible()) await d.getByRole('button',{name:'Zu'}).click(); await settle(p,900)
    await p.getByRole('button',{name:/Queue/}).nth(1).click(); await settle(p,600); console.log((await p.getByRole('dialog',{name:'Queue'}).innerText()), JSON.stringify(await p.getByRole('dialog',{name:'Queue'}).boundingBox()))
  }); await p.done()
}
