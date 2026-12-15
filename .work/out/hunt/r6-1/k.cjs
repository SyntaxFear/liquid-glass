const { page } = require('./util.cjs'), path = require('path')
module.exports = async ({ browser, url }) => {
  let p = await page(browser, url, 'pairs', { viewport: { width: 700, height: 2600 } }); await p.waitForTimeout(500)
  for (const l of await p.evaluate(() => [...document.querySelectorAll('[data-pair]')].map((e) => { const b = e.getBoundingClientRect(); return `${e.dataset.pair}: ${Math.round(b.width)} <- ${[...e.children].map((c) => Math.round(c.getBoundingClientRect().width)).join('+')} past ${Math.round(Math.max(...[...e.children].map((c) => c.getBoundingClientRect().right)) - b.right)}` }))) console.log(l)
  await p.screenshot({ path: path.join(__dirname, `pairs-${process.argv[2]}.png`) }); console.log(p.errs); await p.context().close()
  p = await page(browser, url, 'crumbs'); await p.waitForTimeout(500)
  for (const l of await p.evaluate(() => [...document.querySelectorAll('[data-crumbs]')].map((e) => { const n = e.querySelector('nav'); return `${e.dataset.crumbs}: ${Math.round(n.getBoundingClientRect().width)} of 260 "${n.innerText.replace(/\s+/g, ' ')}"` }))) console.log(l)
  await p.locator('[data-crumbs="plain "]').scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(__dirname, `crumbs-${process.argv[2]}.png`) }); console.log(p.errs); await p.context().close()
  for (const d of ['tags', 'multi']) for (const touch of [true, false]) { p = await page(browser, url, d, touch ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } } : {}); try {
    const i = p.locator('[data-stage] input').first(); touch ? await i.tap() : await i.click(); await p.waitForTimeout(500); if (!(await p.locator('[role=option]').count())) await p.keyboard.type('O'); await p.waitForTimeout(700)
    const sc = () => p.evaluate(() => { let e = document.querySelector('[role=option]'); while (e && !(e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; window.sc = e; return e && Math.round(e.scrollTop) })
    await sc(); await p.evaluate(() => window.sc.scrollTo(0, 900)); await p.waitForTimeout(300); const a = await sc(); const box = await p.evaluate(() => { const r = window.sc.getBoundingClientRect(); return [r.x + 60, r.y + r.height / 2] }); touch ? await p.touchscreen.tap(...box) : await p.mouse.click(...box); await p.waitForTimeout(600); console.log(d, 'touch', touch, a, '->', await sc(), await p.evaluate(() => document.querySelectorAll('[data-stage] [data-glass-chip]').length)) } catch (e) { console.log(d, touch, e.message.slice(0, 120)) } await p.context().close() }
}
