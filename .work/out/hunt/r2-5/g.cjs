process.env.BARS='1'
module.exports = async ({ open }) => {
  const D=__dirname+'/'
  let p=await open('glass-date-range-picker-basic',{theme:'dark',nogl:true,height:800})
  await p.locator('[data-date-field] input:not([type=hidden])').first().click(); await p.keyboard.type('05102027'); await p.locator('[data-date-field] button').click(); await p.waitForTimeout(1000); await p.screenshot({path:D+'after-range-open.png'}); console.log(await p.evaluate(()=>document.activeElement.getAttribute('aria-label')))
  await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400); await p.screenshot({path:D+'g0.png'}); await p.close()
  for (const [d,sel,n] of [['glass-date-picker-basic','[data-date-field] button','g1'],['glass-time-picker-columns','[data-time-field] button','g2']]) {
    p=await open(d,{theme:'dark',width:760,height:640}); await p.locator(sel).first().click(); await p.waitForTimeout(2500); await p.screenshot({path:D+n+'a.png'}); await p.evaluate(()=>{document.documentElement.dataset.theme='light';document.documentElement.classList.remove('dark')}); await p.waitForTimeout(2500); await p.screenshot({path:D+n+'b.png'}); await p.close()}
}
