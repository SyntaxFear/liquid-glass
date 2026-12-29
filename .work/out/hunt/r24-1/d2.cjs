const D=__dirname
module.exports = async ({ open, ok }) => {
  console.log('start',Date.now()%1e6)
  { const d='glass-cookie-consent-map'; const p = await open(d,{phone:true,nogl:true}); const b=p.locator('[data-stage] button').first(); await b.tap(); await p.waitForTimeout(700); await p.screenshot({path:`${D}/ph-${d}.png`}); await p.getByRole('dialog').getByRole('button',{name:'Accept all'}).tap(); await p.waitForTimeout(600); console.log((await p.locator('[data-stage]').innerText()).replace(/\n/g,'|')); await p.getByRole('button',{name:'Cookies on this page'}).tap(); await p.waitForTimeout(600);await p.screenshot({path:`${D}/ph2-${d}.png`}); await p.context().close() }
  const p = await open('glass-cookie-consent-basic',{nogl:true}); const f=()=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+':'+(e.innerText||e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||'').slice(0,30)})
  await p.keyboard.press('Tab'); console.log(await f()); await p.keyboard.press('Enter'); await p.waitForTimeout(700)
  for(let i=0;i<6;i++){await p.keyboard.press('Tab');console.log(i,await f())}
  await p.getByRole('dialog').getByRole('button',{name:'Choose'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(500); console.log('chosen',await f()); await p.keyboard.press('Space'); for(let i=0;i<4;i++){await p.keyboard.press('Tab');console.log(i,await f())}; 
  await p.getByRole('button',{name:'Save choice'}).press('Enter'); await p.waitForTimeout(600); console.log('after',await f(),(await p.locator('[data-stage]').innerText()))
  console.log('end',Date.now()%1e6)
}
