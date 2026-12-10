process.env.BARS='1'
module.exports = async ({ open }) => {
  const D=__dirname+'/'
  const said = (p)=>p.evaluate(()=>({hid:[...document.querySelectorAll('input[type=hidden]')].map(i=>i.name+'='+i.value),seg:[...document.querySelectorAll('[data-date-field],[data-time-field]')].map(g=>[...g.querySelectorAll('input:not([type=hidden])')].map(i=>i.value||i.placeholder).join('|')),title:[...document.querySelectorAll('[aria-expanded].group\\/title')].map(t=>t.textContent),foc:document.activeElement?.getAttribute('aria-label')||document.activeElement?.tagName}))
  let n=0; const log=async(p,t)=>console.log(t,JSON.stringify(await said(p)))
  let p = await open('glass-date-picker-basic',{theme:'dark',nogl:true})
  const seg=(p,i)=>p.locator('[data-date-field] input:not([type=hidden])').nth(i)
  await seg(p,0).click(); await p.keyboard.type('12312026'); await log(p,'typed 12/31/2026')
  await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); await log(p,'opened')
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400); await log(p,'arrow right over year')
  await p.screenshot({path:D+'a1.png'})
  await p.keyboard.press('Enter'); await p.waitForTimeout(700); await log(p,'enter')
  await p.locator('[data-date-field] button').click(); await p.waitForTimeout(700)
  await p.getByRole('button',{name:'Clear'}).click(); await p.waitForTimeout(600); await log(p,'clear')
  await seg(p,0).click(); await p.keyboard.type('2'); await p.keyboard.type('30'); await p.keyboard.type('2027'); await log(p,'typed 2/30/2027')
  await seg(p,0).click(); await p.keyboard.type('1/5/27'); await p.keyboard.press('Tab'); await log(p,'typed 1/5/27')
  await seg(p,0).click(); await p.keyboard.type('13'); await log(p,'13 in month')
  // paste
  await p.evaluate(()=>{const i=document.activeElement; const d=new DataTransfer(); d.setData('text','2027-03-04'); i.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}); await log(p,'pasted iso')
  for(const lang of ['tr','ka','ar','de']){ await p.evaluate(l=>document.documentElement.lang=l,lang); await p.waitForTimeout(300); await log(p,lang); await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); await p.screenshot({path:D+`a-${lang}.png`}); await p.keyboard.press('Escape'); await p.waitForTimeout(500)}
  await p.close()
  p = await open('glass-date-range-picker-basic',{theme:'dark',nogl:true,height:800})
  const day=(d)=>p.locator(`[data-value="${d}"]:not([data-glass-left] *):not([data-outside])`).first()
  await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); await log(p,'range open')
  const days=await p.evaluate(()=>[...document.querySelectorAll('button[data-value],[data-value]')].map(x=>x.dataset.value).filter(Boolean)); console.log(days[0],days.at(-1),days.length)
  const b=days.filter(x=>x>=days[20])
  await day('2027-01-08').click(); await p.waitForTimeout(200); await day('2026-12-20').hover(); await p.waitForTimeout(700); await p.screenshot({path:D+'a2.png'}); await log(p,'back hover')
  await day('2026-12-20').click(); await p.waitForTimeout(700); await log(p,'back chosen'); await p.screenshot({path:D+'a3.png'})
  // type last before first
  await seg(p,0).click(); await p.keyboard.type('01102027'); await p.waitForTimeout(300); await log(p,'typed first after last'); await p.screenshot({path:D+'a4.png'})
  await p.close()
  p = await open('glass-date-range-picker-basic',{theme:'dark',nogl:true,height:800})
  await seg(p,0).click(); await p.keyboard.type('0110202701052027'); await p.waitForTimeout(500); await log(p,'typed both backwards'); await p.screenshot({path:D+'a5.png'})
  await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); await log(p,'then open'); await p.screenshot({path:D+'a6.png'})
}
