const D=__dirname+'/'
const ks='input,textarea,group,grouparea,native,select,combobox,multi,password,phone,number,numberstack,otp,tags,rich,sign'.split(',')
module.exports = async ({ open, ok }) => {
  let p = await open('f&cols=3&filled', { theme: 'dark', width: 1100, height: 1300, nogl:true })
  await p.addStyleTag({content:'main{max-width:1080px!important}'}); p.setDefaultTimeout(5000)
  const st=()=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-h]')].map(f=>[f.dataset.h,(f.hasAttribute('data-invalid')?'INV ':'')+(f.querySelector('[data-slot=field-error]')?.textContent??'')])))
  const val=()=>p.evaluate(()=>{const fd=new FormData(document.querySelector('form'));return JSON.stringify([...new Set(fd.keys())].map(k=>[k,fd.getAll(k).map(x=>String(x).slice(0,24)).join('|')]))})
  // Enter submits?
  await p.evaluate(()=>{window.n=0;document.addEventListener('submit',e=>{window.n++;e.preventDefault();e.stopImmediatePropagation()},true)})
  const ent=[]
  for(const k of ks){ const c=p.locator(`[data-h=${k}]`).locator('input:not([type=hidden]):not([aria-hidden=true]):visible,textarea:not([aria-hidden=true]):visible,select:visible,[contenteditable]:visible').last(); try{await c.focus({timeout:1500}); await p.evaluate(()=>window.n=0); await p.keyboard.press('Enter'); await p.waitForTimeout(80); ent.push(k+':'+await p.evaluate(()=>window.n)); await p.keyboard.press('Escape')}catch(e){ent.push(k+':?')} }
  console.log('ENTER',ent.join(' '))
  await p.context().close()
  // server errors
  p = await open('f&cols=3&filled', { theme: 'dark', width: 1100, height: 1300, nogl:true }); p.setDefaultTimeout(5000)
  await p.addStyleTag({content:'main{max-width:1080px!important}'})
  await p.evaluate(ks=>window.answer=Object.fromEntries(ks.map(k=>[k,'Server says no'])),ks)
  await p.click('button[type=submit]'); await p.waitForTimeout(1200)
  console.log('SERVER',JSON.stringify(await st())); await p.screenshot({path:D+'e-server.png',fullPage:true})
  const F=(k,s='input:not([type=hidden]),textarea')=>p.locator(`[data-h=${k}]`).locator(s).first()
  const T=async(k,f)=>{try{await f()}catch(e){console.log('ERR',k,e.message.slice(0,200))}}
  await T('input',async()=>{await F('input').click();await p.keyboard.type('x')}); await T('ta',async()=>{await F('textarea').click();await p.keyboard.type('x')}); await T('g',async()=>{await F('group').click();await p.keyboard.type('x')}); await T('ga',async()=>{await F('grouparea').click();await p.keyboard.type('x')})
  await T('native',()=>F('native','select').selectOption('alpha'))
  await T('select',async()=>{await p.locator('[data-h=select] button').first().click();await p.waitForTimeout(500);await p.locator('[role=option]:visible').first().click();await p.waitForTimeout(500)})
  await T('combo',async()=>{await p.locator('[data-h=combobox] [data-glass-drop]').click();await p.waitForTimeout(300);await p.keyboard.press('Escape')})
  await T('multi',async()=>{await p.locator('[data-h=multi] button').first().click();await p.waitForTimeout(300)})
  await T('pw',async()=>{await F('password').click();await p.keyboard.type('x')})
  await T('phone',async()=>{await p.locator('[data-h=phone] input[type=tel]').click();await p.keyboard.press('Backspace')})
  await T('number',async()=>{await p.locator('[data-h=number] button').last().click()}); await T('ns',async()=>{await p.locator('[data-h=numberstack] button').first().click()})
  await T('otp',async()=>{await F('otp').click();await p.keyboard.press('Backspace')})
  await T('tags',async()=>{await p.locator('[data-h=tags] button[aria-label*=Remove], [data-h=tags] button').last().click()})
  await T('rich',async()=>{await p.locator('[data-h=rich] [contenteditable=true]').click();await p.keyboard.type('x')})
  await T('sign',async()=>{await p.getByRole('button',{name:'Clear'}).last().click()})
  await p.waitForTimeout(700)
  console.log('CORRECTED',JSON.stringify(await st())); console.log(await val()); await p.screenshot({path:D+'e-corrected.png',fullPage:true})
  await p.click('button[type=reset]'); await p.waitForTimeout(800); console.log('RESET',JSON.stringify(await st())); console.log(await val()); await p.screenshot({path:D+'e-reset.png',fullPage:true})
  // two presses fast of reset, then disable, enable
  await p.evaluate(()=>window.setD(true)); await p.waitForTimeout(300); console.log('DISABLED',await val()); await p.evaluate(()=>window.setD(false)); await p.waitForTimeout(400); console.log('ENABLED',await val())
}
