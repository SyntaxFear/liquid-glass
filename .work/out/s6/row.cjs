// node ../hunt/r6-1/lab.cjs <main|s6> row.cjs   (React's development build, StrictMode)
const { page } = require('../hunt/r6-1/util.cjs'), path = require('path'), T = process.argv[2]
const SC = () => { const o = [...document.querySelectorAll('[role=option]')].find((e) => e.getClientRects().length); let e = o; while (e && !(e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; window.sc = e; return e ? Math.round(e.scrollTop) : null }
const SC2 = `(${String(SC)})() !== null`
const SEEN = () => { const l = [...document.querySelectorAll('[role=listbox]')].find((e) => e.getBoundingClientRect().height > 20), h = l.querySelector('[data-highlighted]') ?? l.querySelector('[role=option]'), B = l.getBoundingClientRect(), H = h.getBoundingClientRect(); return [Math.round(l.scrollTop), h.textContent.slice(0, 20), H.top >= B.top - 2 && H.bottom <= B.bottom + 2] }
module.exports = async ({ browser, url, ok }) => {
  if (process.env.PIC) { const p = await page(browser, url, 'sel', { colorScheme: 'dark', reducedMotion: 'reduce', gl: true, viewport: { width: 420, height: 560 } }); p.setDefaultTimeout(20000); await p.evaluate(() => (document.documentElement.dataset.theme = 'dark')); await p.locator('[data-stage] button').first().click(); await p.waitForFunction(SC2); await p.waitForTimeout(1500); await p.evaluate(SC); await p.evaluate(() => window.sc.scrollTo(0, 900)); await p.waitForTimeout(400); await p.evaluate(() => window.more()); await p.waitForTimeout(1500); await p.screenshot({ path: path.join(__dirname, `R6-1.3-${T === 'main' ? 'before' : 'after'}.png`) }); await p.context().close(); return }
  const errs = []
  for (const reducedMotion of ['no-preference', 'reduce']) {
    for (const d of ['sel', 'combo']) for (const touch of [false, true]) {
      const p = await page(browser, url, d, { reducedMotion, colorScheme: 'dark', ...(touch ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } } : {}) }), n = `${d} ${touch ? 'touch' : 'mouse'} ${reducedMotion}`
      const t = p.locator('[data-stage] button').first(); touch ? await t.tap() : await t.click(); await p.waitForTimeout(1200)
      p.setDefaultTimeout(20000); await p.waitForFunction(SC2); await p.waitForTimeout(400); await p.evaluate(SC); await p.evaluate(() => window.sc.scrollTo(0, 900)); await p.waitForTimeout(300)
      const a = await p.evaluate(SC); await p.evaluate(() => window.more()); await p.waitForTimeout(600); const b = await p.evaluate(SC)
      ok(`${n}: more rows leave it where it was`, a === 900 && b === a, `${a} -> ${b}`)
      await p.evaluate(() => window.sc.scrollTo(0, 1200)); await p.waitForTimeout(200); await p.evaluate(() => window.more()); await p.waitForTimeout(500); ok(`${n}: and once more`, (await p.evaluate(SC)) === 1200)
      if (d === 'combo' && !touch) { await p.keyboard.press('End'); await p.keyboard.type('3'); await p.waitForTimeout(500); let s = await p.evaluate(SEEN); ok(`${n}: typed, the first match is in sight`, s[2], s); await p.evaluate(() => { const l = [...document.querySelectorAll('[role=listbox]')].find((e) => e.getBoundingClientRect().height > 20); l.scrollTo(0, 9999) }); await p.keyboard.press('Backspace'); await p.waitForTimeout(500); s = await p.evaluate(SEEN); ok(`${n}: taken back, in sight`, s[2], s) }
      errs.push(...p.errs); await p.context().close()
    }
    for (const gl of [false, true]) for (const q of ['5', 's', 't']) {
      const p = await page(browser, url, 'glass-phone-input-basic', { reducedMotion, gl })
      await p.locator('[data-stage] [aria-haspopup]').first().click(); await p.waitForTimeout(900); await p.keyboard.type(q); await p.waitForTimeout(700)
      const s = await p.evaluate(SEEN); ok(`phone ${gl ? 'gl' : 'no gl'} ${reducedMotion} "${q}": first match in sight`, s[2], s)
      errs.push(...p.errs); await p.context().close()
    }
  }
  ok('nothing said by React', !errs.length, [...new Set(errs)].join(' | '))
}
