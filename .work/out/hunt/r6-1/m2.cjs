const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => { for (const gl of [1, 0]) {
  const p = await page(browser, url, 'plain', { gl }); p.setDefaultTimeout(60000); await p.waitForTimeout(3000)
  await p.locator('[data-glass-item-more]').nth(1).click(); await p.waitForTimeout(gl ? 5000 : 800)
  await p.evaluate(() => { const m = document.querySelector('[role=menu]'); window.film = []; let t0; const say = (s) => window.film.push((t0 ? Math.round(performance.now() - t0) : '-') + 'ms ' + s); document.addEventListener('click', () => { t0 = performance.now(); say('click') }, { capture: true, once: true }); let last; const look = () => { const s = `connected ${m.isConnected} shown ${m.matches(':popover-open')} ending ${m.hasAttribute('data-ending-style')}`; if (s !== last) say(s); last = s }; look(); new MutationObserver(look).observe(document, { subtree: true, childList: true, attributes: true }) })
  await p.locator('[role=menuitem]').filter({ hasText: 'Delete' }).click(); await p.waitForTimeout(gl ? 6000 : 1500); console.log('gl', gl, (await p.evaluate(() => window.film)).join(' | ')); await p.context().close() } }
