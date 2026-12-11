const { pg, L } = require('../hunt/r5-3/util.cjs')
module.exports = async ({ browser, url, ok }) => {
  const heads = "[...document.querySelectorAll('[data-glass-item-row]')].map(e=>e.textContent.match(/Row \\d/)[0]+(e.hasAttribute('data-folded')?'F':'')+(e.inert?'I':'')+':'+e.offsetHeight).join(' ')"
  const st = (p) => p.evaluate(`(${heads})+' | focus '+(document.activeElement.closest('li')?.textContent.match(/Row \\d/)?.[0]??document.activeElement.tagName)+' '+(document.activeElement.getAttribute('aria-label')??'')+' | said '+said.join()`)
  const watch = (p, ms) => p.evaluate((ms) => new Promise((r) => { const o = [], t = performance.now(); const f = () => { const h = Math.round(document.querySelector('[data-under]').getBoundingClientRect().top); if (o.at(-1)?.[1] !== h) o.push([Math.round(performance.now() - t), h]); performance.now() - t < ms ? requestAnimationFrame(f) : r(o.map((x) => x.join(':')).join(' ')) }; f() }), ms)
  const del = async (p, i, label = 'Delete') => { await p.locator('[data-glass-item-more]').nth(i).click(); await p.waitForTimeout(450); await p.getByRole('menuitem', { name: label }).click() }
  const thin = (w) => w.split(' ').length > 14 ? w.split(' ').filter((_, i, a) => i < 3 || i > a.length - 4 || i % 5 === 0).join(' ') : w
  let p = await pg(browser, url, 'ask')
  for (const how of ['sync', 'ok', 'no', 'opt']) { p.errs.splice(0); await p.evaluate((h) => { window.how = h; set(['Row 0', 'Row 1', 'Row 2', 'Row 3', 'Row 4']); said.length = 0 }, how); await p.waitForTimeout(700); await del(p, 1); const w = await watch(p, 1500); L(how, '\n  under', thin(w), '\n  end', await st(p), p.errs) }
  // the list is another one: nothing folds
  await p.evaluate(() => { window.how = 'never'; set(['Row 0', 'Row 1', 'Row 2']) }); await p.waitForTimeout(400); await del(p, 1); await p.waitForTimeout(400); await p.evaluate(() => set(['Row 7', 'Row 8'])); await p.waitForTimeout(40); L('another list', await st(p))
  // the last one, two at once
  await p.evaluate(() => { window.how = 'never'; set(['Row 0', 'Row 1', 'Row 2', 'Row 3']) }); await p.waitForTimeout(400); await del(p, 1); await p.waitForTimeout(300); await del(p, 2); await p.waitForTimeout(400); await p.evaluate(() => set(['Row 0', 'Row 3'])); await p.waitForTimeout(40); L('two at once', await st(p)); await p.waitForTimeout(400); L(await st(p), p.errs); await p.context().close()
  p = await pg(browser, url, 'first'); await p.evaluate(() => { window.said = [] })
  await del(p, 1); L('dialog opens', await watch(p, 900)); await p.getByRole('button', { name: 'Cancel' }).click(); L('refused', await watch(p, 800), await st(p)); await del(p, 1); await p.waitForTimeout(700); await p.getByRole('button', { name: 'Yes' }).click(); L('agreed', thin(await watch(p, 1200)), await st(p), p.errs); await p.context().close()
  p = await pg(browser, url, 'ask', { reduced: 1 }); await p.evaluate(() => { window.how = 'sync' }); await del(p, 1); L('reduced', await watch(p, 800), await st(p)); await p.context().close()
  // a finger
  for (const [how, full] of [['ok', 1], ['no', 1], ['no', 0]]) { p = await pg(browser, url, 'ask', { phone: 1 }); await p.evaluate((h) => { window.how = h }, how)
    const cdp = await p.context().newCDPSession(p), b = await p.locator('[data-glass-item-row]').nth(1).boundingBox(), y = b.y + 20; const T = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await T('touchStart', b.x + b.width - 20); for (let i = 1; i < 16; i++) { await T('touchMove', b.x + b.width - 20 - i * (full ? 20 : 8)); await p.waitForTimeout(12) } await T('touchEnd')
    if (!full) { await p.waitForTimeout(400); await p.getByRole('button', { name: 'Delete' }).nth(1).tap() }
    L('swipe', how, full, await watch(p, 1700), await st(p), 'at', await p.evaluate(() => [...document.querySelectorAll('[data-glass-item-cut]>:last-child')].map((e) => e.style.translate).join()), p.errs); await p.context().close() }

}
