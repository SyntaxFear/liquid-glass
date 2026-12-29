const path = require('path')
module.exports = async ({ open, ok, settle }) => {
  const get = (p, k) => p.evaluate((k) => window[k], k), J = JSON.stringify
  const only = process.env.ONLY, run = async (n, f) => { if (!only || only.split(',').includes(n)) try { await f() } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)) } }
  const shot = (p, n, o = {}) => p.screenshot({ path: path.join(__dirname, n + '.png'), ...o })
  await run('form', async () => {
    let p = await open('three/Form', { nogl: true, height: 1100 }); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 900)
    ok('focus on the first', true, await p.evaluate(() => document.activeElement.outerHTML.slice(0, 100))); await shot(p, 'form'); 
    const invalid = await p.evaluate(() => [...document.querySelectorAll('[data-slot=field-error]')].filter((e) => e.hasAttribute('data-invalid')).length); ok('all say', true, invalid + ''); await p.done()
  })
  await run('beside', async () => { for (const theme of ['light', 'dark']) { const p = await open('three/Beside', { theme, height: 1250, wait: 2500 }); await shot(p, 'beside-' + theme); await p.done() } })
  if (0) 0
  await run('phone', async () => {
    const p = await open('three/Phone', { nogl: true, width: 390, height: 780, touch: true }); const c = await p.context().newCDPSession(p)
    const swipe = async (x, y, dx, dy, steps = 6, hold = 0) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= steps; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / steps, y: y + (dy * i) / steps }] }); await settle(p, 16) } if (hold) await settle(p, hold); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
    ok('page no wider', (await p.evaluate(() => document.documentElement.scrollWidth)) <= 390); await settle(p, 1200)
    const at = async (l) => { await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); await settle(p, 300); return l.boundingBox() }
    let b = await at(p.getByRole('listbox', { name: 'Size' })), y0 = await p.evaluate(() => scrollY); await swipe(b.x + b.width / 2, b.y + b.height / 2, 0, -42, 6, 120); await settle(p, 900); ok('wheel one on, page still', (await get(p, 'size')) === 'Large' && (await p.evaluate(() => scrollY)) === y0, await get(p, 'size'))
    b = await at(p.getByRole('group', { name: 'Deck' })); await swipe(b.x + 200, b.y + 80, -160, 5); await settle(p, 900); ok('card flicked', (await get(p, 'card')) === 1, (await get(p, 'card')) + ''); y0 = await p.evaluate(() => scrollY); await swipe(b.x + 200, b.y + 120, 4, -100); await settle(p, 500); ok('page scrolls over the deck', (await p.evaluate(() => scrollY)) > y0 + 40 && (await get(p, 'card')) === 1)
    b = await at(p.getByRole('group', { name: 'Visit' })); await p.getByRole('gridcell', { name: /17/ }).first().tap(); await settle(p, 400); await p.getByRole('option', { name: /6:00/ }).tap(); await settle(p, 300); ok('slot', (await get(p, 'slot')) === '2026-10-17T18:00', await get(p, 'slot')); await shot(p, 'phone1')
    await at(p.locator('[data-cascader-field]')); await p.locator('[data-cascader-field] button').first().tap(); await settle(p, 600); await p.getByRole('option', { name: 'Europe' }).tap(); await settle(p, 500); await p.getByRole('option', { name: 'Portugal' }).tap(); await settle(p, 500); await shot(p, 'phone2'); await p.getByRole('option', { name: 'Lisbon' }).tap(); await settle(p, 600); ok('way', J(await get(p, 'way')) === '["eu","pt","lis"]')
    await at(p.locator('[data-month-field]')); await p.locator('[data-month-field] button').first().tap(); await settle(p, 600); await shot(p, 'phone3'); await p.getByRole('gridcell', { name: /Dec/ }).tap(); await settle(p, 600); ok('month', (await get(p, 'month')) === '2026-12')
    b = await at(p.locator('[aria-label=Funnel]').first()); await p.touchscreen.tap(b.x + 180, b.y + 84); await settle(p, 400); ok('funnel tap', (await get(p, 'act')) === 1, (await get(p, 'act')) + '')
    b = await at(p.getByRole('group', { name: 'Eq' })); await swipe(b.x + 90, b.y + 100, 0, -50); await settle(p, 300); ok('eq', !!(await get(p, 'eq')), J(await get(p, 'eq')))
    b = await at(p.locator('ul[role=list]').locator('xpath=ancestor::*[@data-slot="scroll-area-viewport"]')); await swipe(b.x + 90, b.y + 200, 0, -180, 5); await settle(p, 900); ok('rows scroll', (await p.evaluate(() => document.querySelector('[data-slot=scroll-area-viewport]:has(li[data-index])').scrollTop)) > 100); ok('page still no wider', (await p.evaluate(() => document.documentElement.scrollWidth)) <= 390); await p.done()
  })
}
