const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => { for (const gl of [0]) for (const k of ['DLG', 'POP', 'SHEET']) {
  const p = await page(browser, url, 'toasts', { gl, hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } }), l = []; p.setDefaultTimeout(3000)
  const step = async (n, f, t = 900) => { try { await f() } catch (e) { l.push('!' + e.message.slice(0, 120).replace(/\n/g, ' ')) } await p.waitForTimeout(t); l.push(n + ': ' + await p.says() + ' listed=' + await p.evaluate(() => !!document.querySelector('[data-listed]')) + ' toasts=' + await p.evaluate(() => document.querySelectorAll('[data-slot=toast]').length)) }
  await step('open', () => p.locator(`button[data-t=${k}]`).tap()); for (let i = 0; i < 3; i++) await step('toast' + i, () => p.locator(`[data-toast=${k}]`).tap(), 500)
  await p.screenshot({ path: `${__dirname}/pile-${k}-1.png` })
  const spot = () => p.evaluate(() => { const r = [...document.querySelectorAll('[data-slot=toast]')].map((e) => e.getBoundingClientRect()).sort((a, b) => b.width - a.width)[0]; return [r.x + 60, r.y + r.height / 2] })
  await step('tap pile', async () => p.touchscreen.tap(...await spot())); await p.screenshot({ path: `${__dirname}/pile-${k}-2.png` })
  await step('undo', () => p.getByText('Undo').first().tap()); await step('less', () => p.getByText('Show less').tap()); await step('tap pile', async () => p.touchscreen.tap(...await spot()))
  await step('clear', () => p.locator('[data-slot=toast-region] button[aria-label^=Clear], button[aria-label*=Clear]').first().tap()); await step('clear2', () => p.getByText('Clear', { exact: true }).tap()); await step('field', () => p.locator(`input`).last().tap()); 
  console.log(k, '\n  ' + l.join('\n  ')); await p.context().close() } }
