const D=__dirname
module.exports = async ({ open, ok }) => {
  for (const theme of ['light','dark']) {
    const p = await open('glass-storage-meter-basic', { theme }); const b=p.locator('[data-stage] button')
    await p.screenshot({path:`${D}/sm-${theme}-0.png`,clip:{x:0,y:0,width:900,height:360}})
    if(theme==='light'){ await b.click(); await p.waitForTimeout(250); await p.screenshot({path:`${D}/sm-1.png`,clip:{x:0,y:0,width:900,height:360}}); await b.click(); await p.waitForTimeout(100); await b.click(); await b.click(); await b.click(); await p.waitForTimeout(1500); await p.screenshot({path:`${D}/sm-2.png`,clip:{x:0,y:0,width:900,height:360}}); console.log(await p.locator('[data-stage]').innerText()); console.log(await p.locator('[data-stage]').ariaSnapshot()) }
    await p.context().close()
  }
  for (const d of ['glass-storage-meter-basic','glass-storage-meter-seats','glass-cookie-consent-basic','glass-cookie-consent-map']) { const p = await open(d,{phone:true,nogl:!/basic/.test(d)}); const b=p.locator('[data-stage] button').first(); if(await b.count()) await b.tap(); await p.waitForTimeout(1200); await p.screenshot({path:`${D}/ph-${d}.png`})
    if(/cookie/.test(d)){ await p.getByRole('dialog').getByRole('button',{name:'Choose'}).tap().catch(()=>{}); await p.waitForTimeout(600); await p.screenshot({path:`${D}/ph2-${d}.png`}); await p.getByRole('switch').last().tap({timeout:3000}).catch(async()=>{await p.getByText('Maps',{exact:true}).last().tap()}); await p.getByRole('button',{name:'Save choice'}).tap(); await p.waitForTimeout(600); console.log(d, (await p.locator('[data-stage]').innerText()).replace(/\n/g,'|')) }
    await p.context().close() }
  // keyboard
  const p = await open('glass-cookie-consent-basic',{nogl:true}); const f=()=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+':'+(e.innerText||e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||'').slice(0,30)})
  await p.keyboard.press('Tab'); console.log(await f()); await p.keyboard.press('Enter'); await p.waitForTimeout(700)
  for(let i=0;i<6;i++){await p.keyboard.press('Tab');console.log(i,await f())}
  await p.getByRole('dialog').getByRole('button',{name:'Choose'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(500); console.log('chosen',await f()); await p.keyboard.press('Space'); for(let i=0;i<4;i++){await p.keyboard.press('Tab');console.log(i,await f())}; 
  await p.getByRole('button',{name:'Save choice'}).press('Enter'); await p.waitForTimeout(600); console.log('after',await f(),(await p.locator('[data-stage]').innerText()))
}
