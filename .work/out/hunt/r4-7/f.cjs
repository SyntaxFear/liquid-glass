const { page } = require('./util.cjs')
module.exports = async (o) => { process.env.K = 'dialog,sheet,hover'; await require('./hook.cjs')(o); await require('./again1.cjs')(o)
  const { browser, url } = o
  // nothing left standing on the way out: is the inner one gone smoothly
  const p = await page(browser, url, 'ic-dialog'); await p.evaluate(() => window.set(true)); await p.waitForTimeout(700); await p.locator('[data-t]').click(); await p.waitForTimeout(700)
  console.log('inner on its way out', await p.evaluate(() => new Promise((r) => { const l = []; const t = performance.now(); window.set(false); const f = () => { const d = [...document.querySelectorAll('[role=dialog]')].pop(); l.push(d ? (+getComputedStyle(d).opacity).toFixed(2) : '-'); performance.now() - t < 500 ? requestAnimationFrame(f) : r(l.filter((x, i) => x !== l[i - 1]).join(' ')) }; f() })), p.errs)
  const c = await page(browser, url, 'xcombof'); const i = c.locator('[data-stage] input').first(); await i.click(); await c.keyboard.type('zzz'); await c.waitForTimeout(1300); console.log('rows', await c.locator('[role=option]').allTextContents(), await c.evaluate(() => document.querySelector('[data-glass-popup]')?.textContent)); await c.locator('[role=option]').last().click().catch((e) => console.log('noclick')); await c.waitForTimeout(500); console.log('failed fetch, own text pressed', await i.inputValue(), await c.log())
}
