const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => {
 const run = async (d, steps, o) => { const p = await page(browser, url, d, o); p.setDefaultTimeout(2000); const l = []; for (const [n, f, t] of steps) { try { await f(p) } catch (e) { l.push('!' + e.message.slice(0, 100).replace(/\n/g, ' ')) } await p.waitForTimeout(t ?? 600); l.push(n + ': ' + await p.says()) } console.log(`${d} ${l.join(' | ')}${p.errs.length ? ' ERR ' + p.errs.join(';') : ''}`); await p.context().close() }
 const c = (s, n) => [n ?? s, (p) => p.locator(s).last().click()], k = (x, t) => [x, (p) => p.keyboard.press(x), t]
 const O = c('[data-t=OUTER]', 'outer'), E = k('Escape')
 await Promise.all([
 (async () => {
 await run('menudialog', [O, c('[data-m]', 'menu'), c('[role=menuitem]', 'rename'), E, E])
 await run('beside', [O, c('[data-go=INNER]', 'go'), E, E])
 await run('forms', [O, k('Enter'), c('button:text-is("Shut")', 'shut'), c('button:text-is("Ask")', 'ask'), c('button:text-is("Confirm")', 'yes'), c('button[aria-label*="moji"]', 'emoji'), k('Enter'), c('button[aria-label*="col"]', 'color'), E, c('[data-m]', 'menu'), k('Enter'), c('button:text-is("send")', 'send')])
 await run('dialogform', [c('[data-t=DLG]', 'dlg'), c('[data-p]', 'pop'), c('button:text-is("Save")', 'save empty'), ['fill', (p) => p.locator('[aria-label=inner]').fill('x')], k('Enter'), c('button:text-is("Send")', 'send empty'), ['fill', (p) => p.locator('[aria-label=field]').fill('x')], c('button:text-is("Send")', 'send')])
 })(), (async () => {
 await run('swap', [c('[data-t]', 'open'), c('[data-next=A]', 'to B'), c('[data-next=B]', 'to A'), ['js B', (p) => p.evaluate(() => go('B'))], E, ['quick', (p) => p.evaluate(async () => { go('A'); await new Promise((r) => setTimeout(r, 30)); go('B'); await new Promise((r) => setTimeout(r, 30)); go('A') }), 900], E])
 await run('nav', [['hover', (p) => p.locator('[data-t=OUTER]').hover(), 800], c('[data-go=INNER]', 'go'), E, c('[data-t=POP]', 'pop'), E, ['select', (p) => p.locator('button[role=combobox],button[aria-haspopup=listbox]').last().click()], E, E])
 await run('nav', [['key', async (p) => { await p.locator('[data-t=OUTER]').focus(); await p.keyboard.press('Enter') }], k('Tab'), k('Tab'), k('Enter'), E, k('Tab'), k('Enter'), E, k('Tab'), k('Tab'), k('Tab')])
 })(), (async () => {
 await run('windowpop', [c('[data-t=OUTER]', 'outer'), E, c('button[aria-haspopup=listbox],[role=combobox]', 'select'), E, c('[data-t=OUTER]', 'outer'), ['shut', (p) => p.evaluate(() => setO(false))], ['again', (p) => p.evaluate(() => setO(true))]])
 await run('tipped', [['hover', (p) => p.locator('[data-t=OUTER]').hover(), 1200], O, E, k('Tab')])
 await run('refuse', [O, E, E, O, ['out', (p) => p.mouse.click(800, 700)]])
 await run('route', [c('[data-t=DLG]', 'dlg'), O, c('[data-go=INNER]', 'go'), ['leave', (p) => p.evaluate(() => leave())], ['click', (p) => p.locator('[data-after]').click()]])
 })()])
}
