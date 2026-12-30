// Lyrics: a press on its bar or beside its words leaves a listener for `pointercancel` on the window for good. And held there for as long as one likes, the words still stay, and let go they come back.
const { arm } = require('./count.cjs')
module.exports = async (x) => {
  arm(x)
  const p = await x.open('leak/Scene&c=lyrics', { nogl: true }), w = (ms) => p.waitForTimeout(ms), n = () => p.evaluate(() => state().lis['window pointercancel'] || 0)
  const b = await p.locator('[aria-label=Words]').first().boundingBox(), a = await n()
  for (let i = 0; i < 10; i++) { await p.mouse.move(b.x + 4, b.y + 100); await p.mouse.down(); await p.mouse.up() }
  await w(200)
  x.ok('ten presses leave no listener', a === (await n()), a + ' → ' + (await n()))
  await w(4600)
  const box = (to) => p.evaluate((to) => { const e = [...document.querySelectorAll('*')].find((e) => e.querySelector('li') && /auto|scroll/.test(getComputedStyle(e).overflowY)); if (to != null) e.scrollTo({ top: to, behavior: 'instant' }); return Math.round(e.scrollTop) }, to)
  const rest = await box()
  await p.mouse.down(); const held = await box(rest + 150); await w(4700); const still = await box(); await p.mouse.up(); await w(1000); const free = await box(); await w(4500); const back = await box()
  x.ok('held for five seconds it stays, and a second after', held > rest + 50 && still === held && free === held, [rest, held, still, free].join(' '))
  x.ok('let go it comes back', Math.abs(back - rest) < 3, back)
  await p.done()
}
