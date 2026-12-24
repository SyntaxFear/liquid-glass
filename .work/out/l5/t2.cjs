const { pg, L } = require('../hunt/r5-3/util.cjs')
module.exports = async ({ browser, url }) => { const T = process.argv[2] === 'main' ? 'before' : 'after'
  let p = await pg(browser, url, 'first', { gl: 1, theme: 'dark', viewport: { width: 520, height: 480 } }); await p.locator('[data-glass-item-more]').nth(1).click(); await p.waitForTimeout(2500)
  // (The moment before the row comes back, held.)
  await p.evaluate(() => { const s = window.setTimeout; window.setTimeout = (f, t, ...x) => s(f, t === 100 ? 60000 : t, ...x) })
  await p.getByRole('menuitem', { name: 'Delete' }).click(); await p.waitForTimeout(3000); await p.screenshot({ path: `${__dirname}/R5-4.1-${T}.png` }); L(await p.evaluate(() => [...document.querySelectorAll('[data-glass-item-row]')].map((e) => e.offsetHeight).join())); await p.context().close()
  p = await pg(browser, url, 'row&c=max-w-full&only=password,sign', { gl: 1, theme: 'dark', viewport: { width: 520, height: 420 } }); await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/R5-3.5-${T}.png` }); await p.context().close()
  p = await pg(browser, url, 'fit', { gl: 1, theme: 'dark', viewport: { width: 700, height: 620 } }); await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/R5-1.2-${T}.png` }); L(await p.evaluate(() => [...document.querySelectorAll('[data-crumb]')].map((e) => e.getBoundingClientRect().width).join())) }
