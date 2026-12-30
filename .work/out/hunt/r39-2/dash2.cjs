const L = require('./lib.cjs'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.TH ?? 'dark', touch = !!process.env.TOUCH, tag = `d2-${theme}${touch ? '-t' : ''}`
  const o = { theme, touch, width: touch ? 390 : 1280, height: touch ? 2200 : 1100, wait: 1800, timeout: 40000 }, T = (l) => (touch ? l.tap() : l.click())
  const p = await open('dash2/Dash&s=' + encodeURIComponent(JSON.stringify({ range: 'week', k: 2.3, extra: ['New 1'], who: 'New 1' })), o), B = (n) => p.getByRole('button', { name: n })
  const chart = (n) => p.locator('h2', { hasText: n }).locator('..')
  await T(p.getByRole('tab', { name: 'Month' }).or(p.getByRole('radio', { name: 'Month' })).first()); await T(B('Queue')); await T(B('Hire')); await T(B('Note')); await settle(p, 1500); await T(chart('Team').getByText('Lena')); await settle(p, 500)
  if (touch) { const b = await chart('Funnel').getByText('Chose a room').first().boundingBox(); await p.touchscreen.tap(b.x + 150, b.y + 8); await settle(p, 1500); await L.shot(p, tag + '-lens'); await p.touchscreen.tap(3, 3) } else await p.mouse.move(2, 2)
  await p.evaluate(() => document.activeElement?.blur()); console.log('rest after', await L.quiet(p, 15000)); await L.rest(p, ok, 'dash')
  const a = await p.screenshot(); fs.writeFileSync(`${__dirname}/${tag}-live.png`, a)
  const f = await open('dash2/Dash&s=' + encodeURIComponent(JSON.stringify({ range: 'month', k: 2.3, extra: ['New 1', 'New 2'], who: 'lena', waits: true, note: true })), o); if (!touch) await f.mouse.move(2, 2); await settle(f, 1200); await L.quiet(f, 9000); const b = await f.screenshot(); fs.writeFileSync(`${__dirname}/${tag}-fresh.png`, b)
  console.log('PIX', JSON.stringify(await L.pdiff(f, a, b, 2))); console.log('BOX', JSON.stringify(L.diff(await L.boxes(p), await L.boxes(f))))
}
