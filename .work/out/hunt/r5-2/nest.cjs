const { page } = require('./util.cjs')
module.exports = async ({ browser, url }, opt = { H: process.env.H, K: process.env.K, M: process.env.M }) => {
 const H = opt.H.split(','), K = opt.K.split(','), M = (opt.M || 'u,c').split(',')
 let p = await page(browser, url, 'all', { strict: process.env.PLAIN ? 0 : 1 }), key = 0; p.setDefaultTimeout(1500)
 for (const h of H) for (const k of K) for (const m of M) { if (m !== 'u' && /select|combobox|multi|phone/.test(k)) continue
  const l = []; const step = async (n, f, t = 600) => { try { await f() } catch (e) { l.push('!' + n + ' ' + e.message.slice(0, 80).replace(/\n/g, ' ')) } await p.waitForTimeout(t); l.push(n + ': ' + await p.says()) }
  await p.mouse.move(2, 2); await p.evaluate((s) => { window.log = []; window.show(s) }, { kind: k, mode: m, host: h, hostMode: 'c', key: ++key }); await p.waitForTimeout(150)
  const T = (n) => p.locator(`[data-t=${n}] :is(button), button[data-t=${n}], a[data-t=${n}]`).last()
  const ho = async () => { if (h === 'hover') await T('OUTER').hover(); else await T('OUTER').click(); await p.waitForTimeout(h === 'hover' ? 900 : 650) }
  const press = async () => { if (m === 'c' && process.env.GO) await p.locator('[data-go=INNER]').click(); else if (/tooltip|hover/.test(k)) await T('INNER').hover(); else if (/combobox|multi/.test(k)) await p.locator('[data-t=INNER] input').click(); else await T('INNER').click(); if (k === 'hover') await p.waitForTimeout(450) }
  await step('host', ho, 0); await step('in', press); await step('esc', () => p.keyboard.press('Escape')); 
  if (/tooltip|hover/.test(k)) await p.mouse.move(2, 2), await p.waitForTimeout(500)
  if (!(await p.locator('[data-t=INNER]').count())) await step('host2', ho, 0)
  await step('in2', press); await step('hostshut', () => p.evaluate(() => setOUTER(false)), 800); await step('reopen', () => p.evaluate(() => setOUTER(true)), 900)
  await step('shut', () => p.evaluate(() => setOUTER(false)), 500)
  await p.evaluate(() => window.show(null)); await p.waitForTimeout(150); const s = await p.st(); l.push(`gone: ${s.open} f=${s.f} [${s.log}] inert${s.inert} ${s.lock}`)
  console.log(`${h}>${k}/${m} ${l.join(' | ')}${p.errs.length ? ' ERR ' + p.errs.splice(0).join(' ; ') : ''}`)
 }
}
