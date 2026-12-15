const base = require('../r5-2/util.cjs')
exports.page = base.page
exports.go = async (browser, url, runs, par = 3) => { let i = 0; await Promise.all(Array.from({ length: par }, async () => { while (i < runs.length) { const [name, d, steps, o = {}] = runs[i++]
  const p = await base.page(browser, url, d, { strict: 1, ...o }); p.setDefaultTimeout(2500); const l = []
  p.T = (n) => p.locator(`[data-t=${n}] button, button[data-t=${n}], a[data-t=${n}]`).last()
  for (const [n, f, t] of steps) { try { await f(p) } catch (e) { l.push('!' + e.message.slice(0, 110).replace(/\n/g, ' ')) } await p.waitForTimeout(t ?? 700); l.push(n + ': ' + await p.says()) }
  const e = await p.st(); console.log(`## ${name} (${d})\n   ${l.join('\n   ')}\n   end lock=${e.lock}${p.errs.length ? '\n   ERR ' + p.errs.join(' ; ') : ''}`); await p.context().close() } })) }
exports.c = (s, n, t) => [n ?? s, (p) => p.locator(s).last().click(), t]
exports.t = (n, t) => ['T' + n, (p) => p.T(n).click(), t]
exports.k = (x, t) => [x, (p) => p.keyboard.press(x), t]
exports.txt = (s, t) => [s, (p) => p.getByText(s, { exact: true }).last().click(), t]
