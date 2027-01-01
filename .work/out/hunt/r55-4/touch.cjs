// fingers: the lens, a chart, a row drawn aside, the page scrolled over them
const L = require('./lib.cjs')
module.exports = async ({ open, ok }) => { const p = await open('move/App', { nogl: true, touch: true, width: 390, height: 800 }), F = await L.finger(p), sy = () => p.evaluate(() => scrollY)
  const m = await F.mid(p.getByRole('button', { name: 'Magnify' }))
  await F.drag([m[0] - 60, m[1]], [m[0] + 60, m[1] + 4], { n: 14, rest: 0 }); await F.wait(300); await L.shot(p, 'tc1'); ok('page did not scroll sideways', (await L.wide(p)) === 0)
  await F.T('touchStart', m[0], m[1]); await F.wait(600); await F.T('touchMove', m[0] + 20, m[1] - 40); await F.wait(300); await L.shot(p, 'tc2'); await F.T('touchEnd'); await F.wait(700); await L.shot(p, 'tc3'); ok('held: page stays', (await sy()) === 0, await sy())
  await p.getByRole('tab', { name: 'Cost' }).tap(); await p.waitForTimeout(900)
  const c = await F.mid(p.getByRole('slider', { name: 'Diesel' })), y0 = await sy()
  await F.drag([c[0] - 80, c[1]], [c[0] + 80, c[1] + 3], { n: 14 }); await F.wait(300); console.log(await L.said(p)); ok('chart read, page still', (await sy()) === y0)
  await F.drag([c[0], c[1]], [c[0] + 3, c[1] - 200], { n: 12 }); await F.wait(600); ok('page scrolls over the chart', (await sy()) > y0 + 80, `${y0} ${await sy()}`)
  await p.getByRole('tab', { name: 'News' }).tap(); await p.waitForTimeout(900); await p.getByRole('button', { name: 'With a key' }).tap(); await p.waitForTimeout(1800)
  const r = await F.mid(p.getByText('Message 1')); await F.drag([320, r[1]], [140, r[1]], { n: 12 }); await F.wait(600); await L.shot(p, 'tc4'); await F.drag([330, r[1]], [20, r[1]], { n: 10 }); await F.wait(700); await L.shot(p, 'tc5'); console.log(await L.said(p), await L.foc(p)); await p.done() }
