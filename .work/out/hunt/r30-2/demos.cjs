// ONLY=slug : every docs demo of it with real glass, light at 900 and dark on a phone's width: at rest, in use, after
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), D = __dirname
const slug = process.env.ONLY, ids = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => f.startsWith(`glass-${slug}-`)).map((f) => f.slice(0, -4))
const cl = (sel) => async (p) => { await p.locator(sel).first().click() }, btn = (n) => async (p) => { await p.getByRole('button', { name: n }).first().click() }
const hov = (sel, n = 0) => async (p) => { const l = p.locator(sel).nth(n); await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }) }, off = async (p) => p.mouse.move(2, 2)
const keys = (...k) => async (p) => { for (const n of k) await p.locator(`[data-glass-key="${n}"]`).first().click() }
const USE = {
  'flip-card': (id) => id.endsWith('actions') ? [btn('Settings'), async (p) => { await p.getByText('Wind', { exact: true }).last().click(); await p.getByRole('button', { name: 'Done' }).click() }] : id.endsWith('basic') ? [btn('Turn over')] : [async (p) => { const b = await p.locator('[data-flip-card]').first().boundingBox(); await p.mouse.click(b.x + 50, b.y + 40) }],
  'flow-diagram': () => [hov('[data-step]', 2), off], 'word-cloud': (id) => [...(id.endsWith('seasons') ? [async (p) => p.locator('[data-stage] button,[data-stage] [role=radio],[data-stage] [role=tab]').nth(1).click()] : []), hov('[data-word]', 2)],
  'follow-button': () => [cl('button[aria-pressed]'), async (p) => { await off(p); await p.waitForTimeout(200); await hov('button[aria-pressed]')(p) }],
  'pricing-table': (id) => [async (p) => { const y = p.getByText(/Yearly|year/i).first(); if (await y.count()) await y.click().catch(() => {}) }, async (p) => { const b = p.locator('[role=article] button:not([aria-disabled=true])').last(); if (await b.count()) await b.click() }],
  'shopping-cart': (id) => id.endsWith('summary') ? [] : [async (p) => { if (id.endsWith('sheet')) { await p.getByRole('button', { name: 'Cart' }).click(); await p.waitForTimeout(1200) } }, async (p) => { if (id.endsWith('code')) { await p.getByLabel('Code').fill('HELLO'); await p.getByRole('button', { name: 'Apply' }).click() } await p.getByRole('button', { name: /Increase|Increment/i }).first().click() }, async (p) => p.getByRole('button', { name: /^Remove \w/ }).first().click()],
  'scroll-progress': () => [async (p) => { const b = await p.locator('[data-stage] [tabindex="0"], [data-stage] .overflow-y-auto').first().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.wheel(0, 160) }],
  stopwatch: () => [btn(/^Start/), async (p) => { const l = p.getByRole('button', { name: 'Lap', exact: true }); if (await l.count()) for (let i = 0; i < 3; i++) { await l.click(); await p.waitForTimeout(250) } }, btn(/^Stop/)],
  footer: () => [async (p) => { const t = p.locator('footer button[aria-expanded]').filter({ visible: true }); if (await t.count()) await t.last().click() }],
  'number-keypad': (id) => [keys('1', '2'), keys('Backspace')],
  magnifier: () => [hov('button[aria-label]'), off], 'product-card': () => [async (p) => { const c = p.locator('[role=article] button[aria-pressed]').last(); if (await c.count()) await c.click() }, async (p) => { const b = p.getByRole('button', { name: /Add to cart/ }).first(); if (await b.count()) await b.click() }],
  'virtual-keyboard': (id) => [async (p) => { await p.locator('[data-stage] input, [data-stage] textarea').first().click(); const k = p.locator('[data-glass-key]'); await k.nth(3).click(); await k.nth(4).click() }, keys('to:signs')],
  'seat-picker': () => [async (p) => { const s = p.locator('[data-seat]:not([aria-disabled])'); await s.nth(3).click(); await s.nth(8).click() }],
}
module.exports = async ({ open, ok, browser }) => {
  const files = [], theme = process.env.THEME || 'light', wide = theme === 'light' ? 760 : 390
  for (const id of ids.filter((i) => !process.env.IDS || process.env.IDS.split(",").includes(i.slice(6)))) { let n = 0; const p = await open(id, { theme, width: wide, height: 860 }); p.setDefaultTimeout(9000)
    const shot = async () => { const f = `${D}/tmp-demo-${id}-${theme}-${n}.png`; await p.screenshot({ path: f, timeout: 40000 }); files.push([`${id.slice(6)} ${n++}`, f]) }
    try { await shot(); for (const u of USE[slug](id)) { await u(p); await p.waitForTimeout(1300); await shot() } ok(`${id} ${theme}: page no wider`, (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0) } catch (e) { ok(`${id} ran`, false, e.message.slice(0, 200)) }
    await p.context().close(); await lib.montage(browser, `${D}/demo-${slug}-${theme}.png`, Math.min(8, Math.max(4, files.length)), 250, files) }
  for (const [, f] of files) fs.unlinkSync(f)
}
