const H = require('./h.cjs')
module.exports = async (x) => { const { p, press, step, L, get, M } = await H.start(x, 'gym/App', process.env.TOUCH ? 'b' : 'a'), { settle } = x
  await press('button', 'Done, 40 points'); await press('tab', 'Board'); await step('board')
  await press('button', 'Refresh', { t: 1500 }); await step('li overtakes')
  await press('radio', 'This month', { t: 1500 }); await step('month')
  await press('button', /Tom Okafor/); await step('sheet of tom')
  const s = p.getByRole('slider').first(); const b = await s.boundingBox(); if (b) { if (M) await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height *.36); else await p.mouse.move(b.x + b.width *.4, b.y + b.height * .36, {steps:4}); await settle(p, 700); await step('point in the sheet') }
  await p.keyboard.press('Escape'); await settle(p, 700); await step('esc1'); await p.keyboard.press('Escape'); await settle(p, 900); await step('esc2')
  await press('tab', 'Sets', { t: 1700 }); await step('sets')
  const c = await p.locator('[role=slider]').first().boundingBox(); if (M) await p.touchscreen.tap(c.x + c.width * .5, c.y + c.height * .3); else await p.mouse.move(c.x + c.width * .5, c.y + c.height * .3); await settle(p, 600); await step('read'); console.log(await p.locator('[data-read]').innerText())
  await press('button', /Month/); await step('months open'); await press('gridcell', /October/, { t: 1700 }); await step('october fails'); await press('button', 'Try again', { t: 1500 }); await step('october')
  await press('button', /Month/); await press('gridcell', /September/, { t: 1700 }); await step('sept empty'); console.log(await L.tree(p, 'main'))
  await p.done() }
