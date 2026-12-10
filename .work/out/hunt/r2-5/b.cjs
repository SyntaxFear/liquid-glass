process.env.BARS='1'
module.exports = async ({ open }) => {
  const D=__dirname+'/'
  const said = (p)=>p.evaluate(()=>({hid:[...document.querySelectorAll('input[type=hidden]')].map(i=>i.name+'='+i.value),seg:[...document.querySelectorAll('[data-date-field],[data-time-field]')].map(g=>[...g.querySelectorAll('input:not([type=hidden])')].map(i=>i.value||i.placeholder).join('|')),err:[...document.querySelectorAll('[data-slot*=error],[role=alert]')].map(t=>t.textContent),foc:document.activeElement?.getAttribute('aria-label')||document.activeElement?.textContent?.slice(0,30)}))
  const log=async(p,t)=>console.log(t,JSON.stringify(await said(p)))
  let p = await open('glass-time-picker-basic',{theme:'dark',nogl:true})
  const seg=(p,i)=>p.locator('[data-time-field] input:not([type=hidden])').nth(i)
  await seg(p,0).click(); await p.keyboard.type('930p'); await log(p,'930p')
  await seg(p,0).click(); await p.keyboard.type('1430'); await log(p,'1430 on 12h')
  await seg(p,0).click(); await p.keyboard.type('0905'); await p.keyboard.type('AM'); await log(p,'0905AM')
  await p.locator('[data-time-field] button').click(); await p.waitForTimeout(900); await log(p,'open at 9:05'); await p.screenshot({path:D+'b1.png'})
  await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter'); await p.waitForTimeout(600); await log(p,'down enter')
  await p.evaluate(()=>document.documentElement.lang='tr'); await p.waitForTimeout(300); await log(p,'tr')
  await p.locator('[data-time-field] button').click(); await p.waitForTimeout(900); await p.screenshot({path:D+'b2.png'}); await p.keyboard.type('1430'); await p.waitForTimeout(100); await log(p,'typed 1430 in list'); await p.keyboard.press('Escape'); await p.waitForTimeout(500)
  // resize small height
  await p.setViewportSize({width:700,height:360}); await p.waitForTimeout(200); await p.locator('[data-time-field] button').click(); await p.waitForTimeout(900); await p.screenshot({path:D+'b3.png'}); await p.close()
  p = await open('glass-time-picker-columns',{theme:'dark',nogl:true})
  await p.locator('[data-time-field] button').nth(0).click(); await p.waitForTimeout(900); await p.screenshot({path:D+'b4.png'})
  await p.keyboard.press('ArrowUp');await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowDown'); await p.waitForTimeout(700); await log(p,'columns keys'); await p.keyboard.press('Enter'); await p.waitForTimeout(500)
  await p.locator('[data-time-field] button').nth(1).click(); await p.waitForTimeout(900); await p.screenshot({path:D+'b5.png'}); await p.close()
  p = await open('glass-time-picker-form',{theme:'dark',nogl:true})
  await p.getByRole('button',{name:'Book'}).click(); await p.waitForTimeout(700); await log(p,'book empty'); await p.screenshot({path:D+'b6.png'})
  await seg(p,0).click(); await p.keyboard.type('8:00a'); await p.getByRole('button',{name:'Book'}).click(); await p.waitForTimeout(700); await log(p,'book 8am');await p.screenshot({path:D+'b7.png'})
  await p.locator('[data-time-field] button').click(); await p.waitForTimeout(900); await p.screenshot({path:D+'b8.png'}); await p.close()
  p = await open('glass-date-picker-time',{theme:'dark',nogl:true})
  await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); await p.screenshot({path:D+'b9.png'})
  await p.locator('[data-value="2026-10-12"]').first().click(); await p.waitForTimeout(400); await log(p,'day with time');
  await p.keyboard.press('Escape'); await p.waitForTimeout(500)
  await p.locator('[data-date-field] input:not([type=hidden])').first().click(); await p.keyboard.type('10182026'); await log(p,'sunday'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); await log(p,'sunday enter'); await p.screenshot({path:D+'b10.png'})
}
