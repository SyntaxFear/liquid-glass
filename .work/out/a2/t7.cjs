const D = __dirname + '/', T = process.argv[2], S = T === 'main' ? 'before' : 'after'
module.exports = async ({ open, ok }) => {
  for (const theme of ['dark', 'light']) { const p = await open('rtl', { theme, dir: 'rtl', width: 620, height: 380 }); await p.screenshot({ path: `${D}8.7${theme === 'light' ? '-light' : ''}-${S}.png` }); await p.context().close() }
  { const p = await open('glass-accordion-tiles', { theme: 'light', width: 640, height: 480 }); await p.keyboard.press('Tab'); await p.waitForTimeout(600); await p.screenshot({ path: `${D}8.3-light-${S}.png` }); await p.context().close() }
  if (T === 'main') return
  { const p = await open('mix', { reduced: true, nogl: true }); const h = await p.evaluate(() => new Promise((r) => { [...document.querySelectorAll('#cb button,#cb [role=radio],#cb [role=tab]')].find((b) => b.textContent.includes('b.ts')).click(); setTimeout(() => r([document.querySelector('#cb').offsetHeight, document.getAnimations().filter((a) => a.effect.getKeyframes().some((k) => 'height' in k)).length]), 60) })); ok('reduced motion: at once', h[0] === 406 && !h[1], h.join()); await p.context().close() }
  { const p = await open('err', { reduced: true, nogl: true }); await p.click('#err'); await p.waitForTimeout(400); await p.click('#err'); await p.waitForTimeout(60); console.log('reduced close', await p.evaluate(() => document.querySelector('#al')?.offsetHeight)); await p.waitForTimeout(400); ok('gone', await p.evaluate(() => !document.querySelector('#al'))); await p.click('#err'); await p.waitForTimeout(300); ok('back with its words', await p.evaluate(() => document.querySelector('#al').textContent.includes('4821'))); await p.context().close() }
}
const old = module.exports
module.exports = async (a) => {
  const p = await a.open('mix', { theme: 'dark', nogl: true, width: 640, height: 420 }); await p.click('#o'); await p.waitForTimeout(500)
  await p.evaluate(() => new Promise((r) => { const w = (f) => setTimeout(f, 40), all = () => document.getAnimations(); document.querySelector('#o').click(); setTimeout(() => { const first = all(); first.forEach((x) => { x.pause(); x.currentTime = 100 }); w(() => { document.querySelector('#n').click(); setTimeout(() => { all().forEach((x) => { x.pause(); x.currentTime = first.includes(x) ? 319 : 300 }); r() }, 0) }) }, 0) }))
  console.log('8.6 at 300 ms after the change', await p.evaluate(() => document.querySelector('#al').offsetHeight)); await p.screenshot({ path: `${D7}8.6-${process.argv[2] === 'main' ? 'before' : 'after'}.png` }); await p.context().close()
  await old(a)
}
const D7 = __dirname + '/'
