const L = require('./lib.cjs'), fs = require('fs')
// a finger: joystick, a line on the sheet in real glass; what was drawn is there after the page changes; no scroll meanwhile
module.exports = async ({ open, ok, settle }) => {
  const o = { theme: 'light', touch: true, width: 390, height: 844, wait: 1500, timeout: 30000 }
  const p = await open('studio3/Sound', o), t = (s) => p.locator(s).innerText(), B = (n) => p.getByRole('button', { name: n, exact: true }), c = await p.context().newCDPSession(p), e = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await p.getByLabel('Steer').first().scrollIntoViewIfNeeded(); await settle(p, 500); let j = await p.getByLabel('Steer').first().boundingBox(); const y0 = await p.evaluate(() => scrollY); await e('touchStart', j.x + 88, j.y + 88); for (let i = 1; i < 9; i++) { await e('touchMove', j.x + 88, j.y + 88 - i * 9); await settle(p, 40) } await settle(p, 500); console.log('held', await t('[data-steer]')); ok('up', / 1\.0$/.test(await t('[data-steer]'))); ok('page stood', (await p.evaluate(() => scrollY)) === y0); await L.shot(p, 't-joy', false); await e('touchEnd'); await settle(p, 800); ok('0', (await t('[data-steer]')) === '0.0 0.0')
  await p.locator('[data-draw]').scrollIntoViewIfNeeded(); await settle(p, 800); const s = await p.locator('[data-draw]').boundingBox(); const y1 = await p.evaluate(() => scrollY)
  for (const [a, b] of [[60, 60], [90, 140]]) { await e('touchStart', a, s.y - b); for (let i = 1; i < 12; i++) { await e('touchMove', a + i * 18, s.y - b - 20 * Math.sin(i / 2)); await settle(p, 25) } await e('touchEnd'); await settle(p, 400) }
  ok('2 lines', (await t('[data-draw]')) === '2 lines', await t('[data-draw]')); ok('page stood', (await p.evaluate(() => scrollY)) === y1); await L.shot(p, 't-draw', false)
  await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent === 'Ground').click()); await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent === 'Note').click()); await settle(p, 1800); await L.shot(p, 't-draw2', false)
  console.log(await p.getByRole('button').evaluateAll((l) => l.map((b) => b.getAttribute('aria-label') ?? b.textContent)).then((x) => x.join('|')))
  const col = p.getByRole('button', { name: /colou?r/i }).first(); if (await col.count()) { await col.tap(); await settle(p, 1500); await L.shot(p, 't-col', false); await p.keyboard.press('Escape'); await settle(p, 1000) }
  await L.quiet(p, 8000); await L.rest(p, ok, 'phone'); ok('not wider', (await L.wide(p)) <= 0)
}
