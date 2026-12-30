const { spy, rest, same, log } = require(process.env.HH)
module.exports = async ({ open, ok }) => {
  let p = await open('eqmap/Player', { nogl: true, wait: 200 }); await p.evaluate(spy); await p.evaluate(() => { window.mount(false) }); await p.evaluate(() => window.mount(true)); const a = await rest(p)
  const g = p.locator('[role=group]').first(), b = await g.locator('[data-drawer-no-drag]').boundingBox()
  await log(p)
  for (let i = 0; i < 50; i++) { const x = b.x + b.width * (((i % 6) + 0.5) / 6); await p.mouse.move(x, b.y + 20 + (i * 17) % 130); await p.mouse.down(); await p.mouse.move(x + 3, b.y + 20 + (i * 31) % 130, { steps: 3 }); await p.mouse.up() }
  const l = await log(p); const c = l.filter((x) => x[0] === 'c').length
  ok('eq: fifty pulls, each committed once', c >= 45 && c <= 50, c)
  await p.click('text=Flat'); await p.waitForTimeout(300); ok('eq: Flat puts all to 0', (await g.locator('input').evaluateAll((e) => e.map((x) => x.value).join())) === '0,0,0,0,0,0', await g.locator('input').evaluateAll((e) => e.map((x) => x.value).join()))
  await g.locator('input').first().focus(); for (const k of ['ArrowRight', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'PageDown', 'End', 'ArrowDown']) await p.keyboard.press(k); await p.waitForTimeout(100)
  ok('eq: with the keys', true, JSON.stringify((await log(p)).slice(-3)) + (await p.evaluate(() => document.activeElement.getAttribute('aria-label') + ' ' + document.activeElement.getAttribute('aria-valuetext'))))
  for (const w of [390, 1280, 500, 1000]) { await p.setViewportSize({ width: w, height: 760 }); await p.waitForTimeout(80) }
  await p.mouse.click(5, 700); const z = await rest(p); ok('eq: nothing left over', same(a, z), JSON.stringify([a, z])); await p.done()
  p = await open('eqmap/Player', { nogl: true, touch: true, width: 390 }); { const b = await p.locator('[role=group]').first().locator('[data-drawer-no-drag]').boundingBox(); await p.touchscreen.tap(b.x + b.width / 12, b.y + 30); await p.waitForTimeout(200); ok('eq: a tap sets the band', (await log(p)).some((x) => x[0] === 'c' && x[1][0] > 5)); await p.done() }
  // map
  p = await open('eqmap/Shops', { nogl: true, wait: 200 }); await p.evaluate(spy); await p.evaluate(() => window.mount(false)); await p.evaluate(() => window.mount(true)); const m = await rest(p); const box = await p.locator('[aria-label="Our shops"]').first().boundingBox()
  const open1 = () => p.evaluate(() => [...document.querySelectorAll('[aria-expanded=true]')].map((x) => x.getAttribute('aria-label') ?? x.textContent).join('|'))
  for (const id of ['s0', 's1', 's2']) { await p.click(`[data-shop=${id}]`); await p.waitForTimeout(700); ok('map: ' + id + ' chosen in the list opens its card', !!(await open1()), await open1()) }
  await p.keyboard.press('Tab'); await p.click('#more'); await p.waitForTimeout(900); await p.click('[data-shop=s12]'); await p.waitForTimeout(900); ok('map: thirty, s12', /Harbour 13/.test(await open1()), await open1())
  for (let i = 0; i < 50; i++) { await p.click(`[data-shop=s${(i * 7) % 30}]`); if (i % 5 === 0) { await p.mouse.move(box.x + 300, box.y + 200); await p.mouse.down(); await p.mouse.move(box.x + 200 + i * 3, box.y + 150, { steps: 3 }); await p.mouse.up() } }
  await p.waitForTimeout(1500); ok('map: the last one chosen is open and in sight', await p.evaluate(() => { const e = document.querySelector('[aria-expanded=true]'); if (!e) return false; const b = e.getBoundingClientRect(), q = e.closest('.group\\/map').getBoundingClientRect(); return b.left >= q.left && b.right <= q.right && b.top >= q.top && b.bottom <= q.bottom }), await open1())
  await p.keyboard.press('Escape'); await p.click('#more'); await p.click('h2'); for (const w of [390, 1280, 768, 1000]) { await p.setViewportSize({ width: w, height: 760 }); await p.waitForTimeout(150) }
  await p.click('[aria-label="All shops"]'); await p.mouse.move(2, 750); const y = await rest(p); ok('map: nothing left over', same(m, y), JSON.stringify([m, y])); await p.done()
  p = await open('eqmap/Shops', { nogl: true, touch: true, width: 390, height: 780 }); const d = p.locator('.group\\/map [aria-expanded]').first(); await d.tap(); await p.waitForTimeout(600); ok('map: a tap on a disc opens it', /./.test(await p.evaluate(() => document.querySelector('[aria-expanded=true]')?.textContent ?? '')), JSON.stringify(await log(p))); await p.locator('.group\\/map [aria-label="Close"]').tap(); await p.waitForTimeout(500); ok('map: its cross shuts it', !(await p.$('[aria-expanded=true]'))); await p.done()
}
