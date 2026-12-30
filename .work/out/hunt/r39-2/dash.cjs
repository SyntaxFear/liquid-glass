const L = require('./lib.cjs'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, nogl = !process.env.GL, tag = `dash-${theme}${touch ? '-t' : ''}${nogl ? '' : '-gl'}`
  const o = { theme, touch, nogl, width: touch ? 390 : 1280, height: touch ? 2600 : 1500, wait: 2200, timeout: 40000 }
  const p = await open('dash/Dash', o), T = (l) => (touch ? l.tap() : l.click()), B = (n) => p.getByRole('button', { name: n }), t = (s) => p.locator(s).innerText()
  const chart = (n) => p.locator('h2', { hasText: n }).locator('..')
  await L.shot(p, tag + '-0')
  const at = async (name, words) => { const e = chart(name).locator('text,span,bdi', { hasText: words }).first(); const b = await e.boundingBox(); if (touch) await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else { await p.mouse.move(b.x + b.width / 2 - 3, b.y + b.height / 2); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2) } await settle(p, 900) }
  await at('Funnel', 'Chose a room'); let s = await chart('Funnel').innerText(); await L.shot(p, tag + '-1')
  await T(p.getByRole('tab', { name: 'Month' }).or(p.getByRole('radio', { name: 'Month' })).first()); await settle(p, 1300); await at('Funnel', 'Paid'); console.log('funnel month', (await chart('Funnel').innerText()).replace(/\s+/g, ' '))
  await T(p.getByRole('tab', { name: 'Never' }).or(p.getByRole('radio', { name: 'Never' })).first()); await settle(p, 900); console.log('never', (await chart('Funnel').innerText()).replace(/\s+/g, ' ')); await T(p.getByRole('tab', { name: 'Month' }).or(p.getByRole('radio', { name: 'Month' })).first()); await settle(p, 900)
  const plot = await chart('Prices').locator('svg').last().boundingBox(); if (!touch) await p.mouse.move(plot.x + plot.width / 2, plot.y + plot.height / 2); else await p.touchscreen.tap(plot.x + plot.width / 2, plot.y + plot.height / 2); await settle(p, 800); console.log('plot', (await chart('Prices').innerText()).replace(/\s+/g, ' ').slice(0, 500))
  await T(B('Season')); await settle(p, 1300)
  await at('Booking', 'Room free'); ok('step', (await t('[data-at]')) === 'free', await t('[data-at]')); await T(B('Queue')); await settle(p, 1300); await at('Booking', 'Waiting list'); ok('step wait', (await t('[data-at]')) === 'wait', await t('[data-at]')); await L.shot(p, tag + '-2'); await T(B('Queue')); await settle(p, 1200); console.log('after its step is gone', await t('[data-at]')); await T(B('Queue')); await settle(p, 1200)
  await T(B('Hire')); await T(B('Hire')); await settle(p, 1200); await T(chart('Team').getByText('New 2')); await settle(p, 700); ok('who', (await t('[data-who]')) === 'New 2', await t('[data-who]'))
  await T(chart('Team').getByText('Omar')); await settle(p, 500); await T(B('Omar')); await settle(p, 1200); console.log('omar gone', await t('[data-who]')); await T(chart('Team').getByText('Lena')); await settle(p, 700); ok('lena', (await t('[data-who]')) === 'lena')
  await T(B('Note')); await settle(p, 1200); ok('not wider', (await L.wide(p)) <= 0)
  await p.evaluate(() => document.activeElement?.blur()); if (touch) await p.touchscreen.tap(3, 3); else await p.mouse.move(2, 2); await settle(p, 1500); if (!nogl) await L.rest(p, ok, 'dash')
  const a = await p.screenshot(); fs.writeFileSync(`${__dirname}/${tag}-live.png`, a)
  const f = await open('dash/Dash&s=' + encodeURIComponent(JSON.stringify({ range: 'month', k: 2.3, extra: ['New 1', 'New 2'], left: true, who: 'lena', waits: true, note: true })), o); if (!touch) await f.mouse.move(2, 2); await settle(f, 2500); const b = await f.screenshot(); fs.writeFileSync(`${__dirname}/${tag}-fresh.png`, b)
  console.log('PIX', JSON.stringify(await L.pdiff(f, a, b, 2))); console.log('BOX', JSON.stringify(L.diff(await L.boxes(p), await L.boxes(f))))
}
