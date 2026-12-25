const { page } = require('./util.cjs'), fs = require('fs')
module.exports = async ({ browser, url }) => {
 const all = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map((f) => f.slice(0, -4)).filter((d) => { const s = fs.readFileSync(`/home/user/liquid-glass/src/docs/demos/${d}.tsx`, 'utf8'); return /glass-(select|combobox|multi|phone|date-|time|color|emoji|popconfirm|popover|menu|menubar|navigation|dropdown|dialog|sheet|command|tour|lightbox|hover|context|split|filters|breadcrumb|toolbar|sidebar|navbar|item|message|prompt|trace|event-cal|action-bar|data-table|table-of|video|rich|floating|tags)/.test(s) })
 console.log(all.length)
 const one = async (list) => { for (const d of list) { let p; try { p = await page(browser, url, d); const l = []
   const n = Math.min(4, await p.locator('[data-stage] [aria-haspopup]:visible').count())
   for (let i = 0; i < n; i++) { const t = p.locator('[data-stage] [aria-haspopup]:visible').nth(i); if (await t.isDisabled().catch(() => true)) continue
     await t.evaluate((e) => (window.T = e)); await t.click({ timeout: 1500 }).catch(() => l.push('noclick')); await p.waitForTimeout(500)
     const s = () => p.evaluate(() => [T.getAttribute('aria-expanded') ?? (T.hasAttribute('data-open') ? 'true' : 'none'), !T.isConnected ? 'GONE' : document.activeElement === T ? 'T' : document.activeElement === document.body ? 'body' : document.activeElement.closest('[popover]') ? 'pane' : 'else:' + document.activeElement.outerHTML.slice(0, 40)].join('/'))
     const a = await s(); await p.keyboard.press('Escape'); await p.waitForTimeout(500); const b = await s(); l.push(`${(await t.getAttribute('aria-label').catch(() => '')) ?? ''} ${a} > ${b}`) }
   console.log(d, n, l.join(' | '), p.errs.length ? 'ERR ' + [...new Set(p.errs)].join(' ; ') : '') } catch (e) { console.log(d, 'FAILED', e.message.slice(0, 100)) } await p?.context().close() } }
 await Promise.all([0, 1, 2].map((i) => one(all.filter((_, j) => j % 3 === i)))) }
