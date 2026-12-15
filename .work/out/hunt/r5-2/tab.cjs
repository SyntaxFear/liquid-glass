const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => {
 const p = await page(browser, url, 'all'); let key = 0; p.setDefaultTimeout(1500)
 const run = async (name, s, seq) => { await p.evaluate(() => window.show(null)); await p.waitForTimeout(60); await p.evaluate((s) => { window.log = []; window.show(s) }, { ...s, key: ++key }); await p.waitForTimeout(200); const l = []
  for (const [n, f, t] of seq) { try { await f() } catch (e) { l.push('!' + e.message.slice(0, 80)) } await p.waitForTimeout(t ?? 350); l.push(n + ': ' + await p.says()) } console.log(name, l.join(' | '), p.errs.splice(0).join(';')) }
 const T = (n) => p.locator(`[data-t=${n}] :is(button), button[data-t=${n}], a[data-t=${n}]`).last(), key_ = (k, n = 1, t) => [k + n, async () => { for (let i = 0; i < n; i++) { await p.keyboard.press(k); await p.waitForTimeout(40) } }, t]
 const open = (n) => ['open ' + n, async () => { await T(n).focus(); await p.keyboard.press('Enter') }, 700]
 for (const k of ['popover', 'hover', 'menu', 'dropdown', 'date', 'range', 'time', 'color', 'emoji', 'emojiChild', 'confirm', 'confirmChild', 'select', 'phone', 'modeless']) for (const m of ['u', 'c']) if (m === 'u' || !/select|phone/.test(k))
  await run(`${k}/${m}`, { kind: k, mode: m }, [open('INNER'), ...Array.from({ length: +process.env.N || 6 }, () => key_('Tab', 1, 200)), key_('Tab', 6, 500)])
 for (const k of ['popover', 'menu', 'select', 'combobox', 'date', 'confirm', 'dialog', 'sheet', 'hover', 'window', 'command']) 
  await run(`popover>${k}`, { host: 'popover', hostMode: 'u', kind: k, mode: 'c' }, [open('OUTER'), ['open in', async () => { if (/window/.test(k)) { await p.locator('[data-go=INNER]').focus() } else await (k === 'combobox' ? p.locator('[data-t=INNER] input') : T('INNER')).focus(); await p.keyboard.press(k === 'combobox' ? 'ArrowDown' : 'Enter') }, 700], key_('Tab', 1), key_('Tab', 8, 500), key_('Escape', 1, 500), key_('Escape', 1, 500)])
}
