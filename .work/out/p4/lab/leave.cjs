module.exports=async(o)=>{const {p,st,host,btn}=await require('./common.cjs')(o)
 for(const h of (process.env.H||'popover,hover,calendar,nav').split(',')){const say=async(n,f)=>{try{await host(h,'none');await st();await f();await p.waitForTimeout(500);console.log(h,'|',n,'|',await st())}catch(e){console.log(h,n,'FAILED',e.message.slice(0,120).replace(/\n/g,' '))}}
  await say('Tab out',async()=>{await btn('Edit').focus();for(let i=0;i<5;i++){await p.keyboard.press('Tab');await p.waitForTimeout(60)}})
  await say('Shift+Tab out',async()=>{await btn('Edit').focus();for(let i=0;i<4;i++){await p.keyboard.press('Shift+Tab');await p.waitForTimeout(60)}})
  await say('press outside',async()=>{await p.mouse.click(20,780)})
  await say('press a button outside',async()=>{await p.locator('#before').click()})
  await say('focus by code',async()=>{await btn('Edit').focus();await p.evaluate(()=>document.getElementById('before').focus())})
  await say('Beside, by code',async()=>{await btn('Edit').focus();await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/^(Beside)+$/.test(b.textContent)).click())})
  await say('toast, its button',async()=>{await btn('Say').click();await p.waitForTimeout(900);console.log('  toast out',await st());await btn('Undo').click()})
  await say('select',async()=>{await p.locator('[data-t=host] button').filter({hasText:/Choose/}).first().click();await p.waitForTimeout(700);await p.getByRole('option',{name:'Batumi'}).click()})
  await say('window left',async()=>{await btn('Edit').focus();await p.evaluate(()=>window.dispatchEvent(new FocusEvent('blur')))})
 }
}
