const { page } = require('./util.cjs')
module.exports = async ({ browser, url }, opt = process.env) => {
 const K = (opt.K || 'dialog,alert,modeless,sheet,popover,hover,tooltip,menu,dropdown,date,range,time,color,emoji,emojiChild,confirm,confirmChild,command,lightbox,select,combobox,multi,phone').split(','), M = (opt.M || 'u,c,d,k,r').split(',')
 let p = await page(browser, url, 'all'), key = 0
 for (const k of K) for (const m of M) { if (m === 'k' && !/^(dialog|alert|modeless|sheet|popover|hover|tooltip|menu|dropdown)$/.test(k)) continue; if (m !== 'u' && /select|combobox|multi|phone/.test(k)) continue
  const l = []; const step = async (n, f, t = 550) => { try { await f() } catch (e) { l.push('!' + n + ' ' + e.message.slice(0, 80).replace(/\n/g, ' ')) } await p.waitForTimeout(t); l.push(n + ': ' + await p.says()) }
  await p.mouse.move(2, 2); await p.evaluate((s) => { window.log = []; window.show(s) }, { kind: k, mode: m, key: ++key }); await p.waitForTimeout(m === 'd' ? 700 : 150)
  if (m === 'd') l.push('mount: ' + await p.says())
  const t = p.locator('[data-t=INNER] :is(button), button[data-t=INNER], a[data-t=INNER]').last()
  const press = () => /hover|tooltip/.test(k) ? t.hover() : /combobox|multi/.test(k) ? p.locator('[data-t] input').click() : t.click()
  if (m !== 'd') await step('press', press, /hover/.test(k) ? 1000 : 700)
  await step('esc', () => p.keyboard.press('Escape'))
  if (m !== 'r') { await p.mouse.move(2, 2); await p.waitForTimeout(100)
  if (m === 'c') { await step('set1', () => p.evaluate(() => setINNER(true))); await step('set0', () => p.evaluate(() => setINNER(false))) }
  else if (m === 'k') { await step('ctl1', () => p.evaluate(() => void setINNER(true))); await step('ctl0', () => p.evaluate(() => void setINNER(false))) }
  await p.waitForTimeout(150); await step('again', press, /hover/.test(k) ? 1000 : 700); await step('out', () => p.mouse.click(700, 740))
  if (/hover|tooltip/.test(k)) await p.waitForTimeout(400)
  await step('press3', press, /hover/.test(k) ? 1000 : 700) }
  await p.evaluate(() => window.show(null)); await p.waitForTimeout(200); const s = await p.st(); l.push(`gone: ${s.open} f=${s.f} [${s.log}] inert${s.inert} ${s.lock}`)
  console.log(`${k}/${m} ${l.join(' | ')}${p.errs.length ? ' ERR ' + p.errs.splice(0).join(' ; ') : ''}`)
 }
}
