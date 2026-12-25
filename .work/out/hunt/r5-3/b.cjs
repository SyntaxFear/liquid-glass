const { pg, type, L } = require('./util.cjs')
const only = process.env.S ? process.env.S.split(',') : null
module.exports = async ({ browser, url }) => {
  const step = async (n, f) => { if (only && !only.includes(n)) return; L('==', n); try { await f() } catch (e) { L('!!', n, e.message.slice(0, 600)) } }
  await step('links', async () => { const p = await pg(browser, url, 'host')
    for (const d of ['links', 'links&off']) { await p.go(d)
      for (const turn of [0, 1]) { if (turn) { await p.locator('#turn').click(); await p.waitForTimeout(250) }
        L(d, turn ? 'turned' : '', await p.evaluate(() => [...document.querySelectorAll('[data-h] a, [data-h] button')].map((b) => { const c = getComputedStyle(b); return `${b.textContent} dis=${b.getAttribute('disabled')} aria=${b.getAttribute('aria-disabled')} tab=${b.tabIndex} op=${c.opacity} pe=${c.pointerEvents} cur=${c.cursor}` }).join('\n   ')))
        await p.evaluate(() => { location.hash = '' })
        for (const a of await p.locator('[data-h] a, [data-h] button').all()) { const b = await a.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(40); L('   press', await a.textContent(), await p.log(), 'hash', await p.evaluate(() => { const h = location.hash; location.hash = ''; return h }), await p.act()) } } }
    L(p.errs); await p.done() })
  await step('panes', async () => { const p = await pg(browser, url, 'host', { height: 700 })
    const kinds = (process.env.K ?? 'sheet,dialog,alert,popover,window').split(',')
    for (const kind of kinds) for (const form of ['glass', 'dialog', 'plain', 'outside']) for (const ctl of ['', '&unctl']) for (const how of ['click', 'enter']) {
      if (kind === 'window' && (form === 'dialog' || form === 'outside' || ctl)) continue
      try { await p.go(`pane&kind=${kind}&form=${form}${ctl}`); await p.getByRole('button', { name: 'Open' }).click(); await p.waitForTimeout(700)
      const save = p.getByRole('button', { name: 'Save' }), title = p.locator('[data-h=title] input')
      how === 'click' ? await save.click() : (await title.focus(), await p.keyboard.press('Enter')); await p.waitForTimeout(150); const empty = `${await p.log()} there=${await title.count()} ${await p.act()}`
      await title.fill('Trip'); how === 'click' ? await save.click() : (await title.focus(), await p.keyboard.press('Enter')); await p.waitForTimeout(1100)
      L(kind, form, ctl, how, '| empty:', empty, '| full:', await p.log(), 'there', await title.count(), await p.act(), p.errs.length ? p.errs : '')
      if (await title.count()) { await p.keyboard.press('Escape'); await p.waitForTimeout(500) } } catch (e) { L('!!', kind, form, ctl, how, e.message.slice(0, 200)) }
    } await p.done() })
  await step('max', async () => { const p = await pg(browser, url, 'host', { width: 900 })
    for (const c of ['max-w-40', 'w-full max-w-40', 'max-w-xs', 'w-40', 'flex-1', 'sm:max-w-40', 'max-w-full', 'mx-auto max-w-40', 'min-w-0 flex-1 max-w-60', 'w-full']) for (const way of ['block', 'row', 'narrow']) {
      await p.go(`max&c=${encodeURIComponent(c)}&way=${way}`, 500)
      L(c, '|', way, await p.evaluate(() => [...document.querySelectorAll('[data-h]')].map((h) => { const e = h.firstElementChild, r = e.getBoundingClientRect(), b = h.getBoundingClientRect(), m = Math.max(...[e, ...e.querySelectorAll('*')].filter((x) => x.tagName !== 'CANVAS' && !x.closest('[inert],.sr-only,[aria-hidden]') && x.offsetWidth > 1).map((x) => x.getBoundingClientRect().right)); return `${h.dataset.h}:${Math.round(r.width)}${r.right > b.right + 1 ? '!PAST' : ''}${m > r.right + 2 ? '!in+' + Math.round(m - r.right) : ''}` }).join(' '))) }
    L(p.errs); await p.done() })
}
