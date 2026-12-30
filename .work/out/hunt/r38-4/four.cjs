const { rest } = require('./rig.cjs')
module.exports = async ({ open, ok }) => {
  const T = process.env.T || 'light', p = await open('four/S', { width: 420, height: 640, theme: T }); let n = 0
  const shot = (l) => p.screenshot({ path: `${__dirname}/pic/f${T}${n++}.png` }), box = (s) => p.locator(s).first().boundingBox(), mid = (b) => [b.x + b.width / 2, b.y + b.height / 2]
  const h = mid(await box('[data-state]')); await p.mouse.move(...h); await p.mouse.down(); await p.waitForTimeout(300); await p.evaluate(() => { hold({ tone: 'green' }); document.documentElement.dir = 'rtl' }); await p.waitForTimeout(700); await p.mouse.up(); await p.mouse.move(2, 2); await rest(p, 3000); await shot()
  await p.evaluate(() => { hold({ tone: 'blue', pendingLabel: 'Noch einen Moment bitte' }); document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' }); await rest(p, 3000); await shot()
  await p.evaluate(() => { done(); document.documentElement.dir = 'ltr' }); await rest(p, 4000); await shot()
  // slider held while value/min/max from outside
  const s = await box('[role=slider],[data-slot=slider]') ; const c = await p.evaluate(() => { const e = document.querySelector('[aria-label="Bright"]').getBoundingClientRect(); return [e.x + e.width / 2, e.y + e.height / 2, e.height] })
  await p.mouse.move(c[0], c[1]); await p.mouse.down(); await p.mouse.move(c[0], c[1] - 20, { steps: 4 }); await p.evaluate(() => sl({ max: 200 })); await p.waitForTimeout(100); await p.mouse.move(c[0], c[1] - 40, { steps: 4 }); await p.mouse.up(); await p.mouse.move(2, 2); await rest(p, 3000)
  ok('slider', true, await p.evaluate(() => JSON.stringify([s, vs.slice(-6), document.querySelector('[role=slider],input[type=range]')?.getAttribute('aria-valuetext')]))); await shot()
  const j = mid(await p.evaluate(() => { const r = [...document.querySelectorAll('[role=slider]')].pop().getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } })); await p.mouse.move(...j); await p.mouse.down(); await p.mouse.move(j[0] + 40, j[1] - 20, { steps: 4 }); await p.evaluate(() => jo({ axis: 'x', size: 'lg' })); await rest(p, 3000); await shot(); await p.evaluate(() => jo({ disabled: true })); await rest(p, 2500); ok('off lets go', await p.evaluate(() => !j.x && !j.y), ''); await shot(); await p.mouse.up(); await p.evaluate(() => jo({ disabled: false, size: 'md', axis: 'both' })); await rest(p, 2500); await shot()
  await p.done()
}
