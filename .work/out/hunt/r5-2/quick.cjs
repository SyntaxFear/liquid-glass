const { page } = require('./util.cjs')
module.exports = async ({ browser, url }, opt = process.env) => {
 const K = (opt.K || 'dialog,alert,sheet,popover,menu,dropdown,date,range,time,color,emoji,confirm,confirmChild,command,lightbox,select,phone').split(','), M = (opt.M || 'u,c').split(',')
 const touch = !!opt.TOUCH
 let p = await page(browser, url, 'all', touch ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } } : {}), key = 0; p.setDefaultTimeout(1500)
 const SEL = '[data-t=INNER] :is(button), button[data-t=INNER], a[data-t=INNER]'
 for (const k of K) for (const m of M) { if (m !== 'u' && /select|phone/.test(k)) continue
  const l = [], step = async (n, f, t = 700) => { try { await f() } catch (e) { l.push('!' + n + ' ' + e.message.slice(0, 80).replace(/\n/g, ' ')) } await p.waitForTimeout(t); l.push(n + ': ' + await p.says()) }
  const fresh = async () => { await p.evaluate(() => window.show(null)); await p.waitForTimeout(60); await p.evaluate((s) => { window.log = []; window.show(s) }, { kind: k, mode: m, key: ++key }); await p.waitForTimeout(150) }
  const t = p.locator(SEL).last()
  if (touch) { await fresh(); await step('tap', () => t.tap()); await step('tapout', () => p.touchscreen.tap(380, 800)); await step('tap2', () => t.tap()); await step('in', () => p.locator('[data-in]').tap({ timeout: 300 }).catch(() => {}), 200); await step('dbl', async () => { await fresh(); const b = await t.boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2) }) }
  else {
   await fresh(); const click = (n) => p.evaluate(([s, n]) => { const e = [...document.querySelectorAll(s)].pop(); for (let i = 0; i < n; i++) e.click() }, [SEL, n])
   await step('js1', () => click(1)); await step('js2', () => click(1)); await step('js x2', () => click(2)); await fresh(); await step('js x3', () => click(3))
   await fresh(); await step('dbl', () => t.dblclick()); await fresh(); await step('slowdbl', async () => { await t.click(); await p.waitForTimeout(250); const b = await t.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2) })
   await fresh(); await step('key', async () => { await t.focus(); await p.keyboard.press('Enter') }); await step('key esc x2', async () => { await p.keyboard.press('Escape'); await p.keyboard.press('Escape') }); await step('esc at once', async () => { await p.keyboard.press('Enter'); await p.keyboard.press('Escape') }); await step('space', () => p.keyboard.press('Space'))
  }
  console.log(`${k}/${m} ${l.join(' | ')}${p.errs.length ? ' ERR ' + p.errs.splice(0).join(' ; ') : ''}`)
 }
}
