const D=__dirname+'/'
module.exports = async ({ open, ok }) => {
  const dump = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-h]')].map((f) => {
    const form=f.closest('form'); const k=f.dataset.h; const fd=new FormData(form).getAll(k).map(v=>String(v).slice(0,30)).join('|')
    const host=f.querySelector('[data-glass-host]'); const r=host?.getBoundingClientRect()
    const drop=f.querySelector('[data-glass-drop]')
    return [k,{v:fd,h:Math.round(r?.height??0),inv:f.hasAttribute('data-invalid')?1:0,aria:f.querySelector('[aria-invalid=true]')?1:0,msg:f.querySelector('[data-slot=field-error]')?.textContent??'',drop:drop?(drop.getAttribute('aria-hidden')?0:1):'-',H:Math.round(f.getBoundingClientRect().height)}] })))
  const show=(n,o)=>{console.log('--',n);for(const k in o)console.log(k.padEnd(12),JSON.stringify(o[k]))}
  const p = await open('f&cols=3', { theme: 'dark', width: 1100, height: 1500, nogl:true })
  await p.addStyleTag({content:'main{max-width:1080px!important}'})
  p.setDefaultTimeout(8000)
  const F=(k,s='input:not([type=hidden]),textarea')=>p.locator(`[data-h=${k}]`).locator(s).first()
  await p.click('button[type=submit]'); await p.waitForTimeout(700)
  show('submitted empty', await dump(p)); console.log('focus', await p.evaluate(()=>document.activeElement.closest('[data-h]')?.dataset.h))
  await p.screenshot({path:D+'b-failed.png',fullPage:true})
  const type=async(k,t)=>{await F(k).click();await p.keyboard.type(t)}
  await type('input','Hollis'); await type('textarea','a\nb\nc\nd\ne'); await type('group','exa.com'); await type('grouparea','a\nb\nc\nd')
  await F('native','select').selectOption('beta')
  await p.locator('[data-h=select] button').first().click(); await p.waitForTimeout(700); await p.locator('[role=option]:visible').nth(1).click(); await p.waitForTimeout(500)
  await type('combobox','Be'); await p.waitForTimeout(500); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(300)
  await type('multi','Al'); await p.waitForTimeout(500); await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter'); await p.keyboard.press('Escape'); await p.waitForTimeout(300)
  await type('password','hello1234'); await p.locator('[data-h=phone] input[type=tel]').click(); await p.keyboard.type('2025550123')
  await type('number','4'); await type('numberstack','5'); await F('otp').click(); await p.keyboard.type('123456')
  await type('tags','one,two,'); await p.locator('[data-h=rich] [contenteditable=true]').click(); await p.keyboard.type('Hey\nyou\nall\nfour\nfive')
  await p.locator('[data-h=sign] button').first().click(); await p.waitForTimeout(400); await p.keyboard.type('Hollis Mare'); await p.waitForTimeout(700)
  show('filled', await dump(p))
  await p.screenshot({path:D+'b-filled.png',fullPage:true})
  await p.click('button[type=submit]'); await p.waitForTimeout(150); await p.screenshot({path:D+'b-pending.png',fullPage:true}); await p.waitForTimeout(1200)
  console.log('sent', JSON.stringify(await p.evaluate(()=>window.sent)).slice(0,700))
  await p.click('button[type=reset]'); await p.waitForTimeout(900)
  show('reset', await dump(p)); await p.screenshot({path:D+'b-reset.png',fullPage:true})
}
