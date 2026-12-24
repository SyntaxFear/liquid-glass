const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => {
 const run = async (d, steps, o) => { const p = await page(browser, url, d, o); p.setDefaultTimeout(2000); const l = []; for (const [n, f, t] of steps) { try { await f(p) } catch (e) { l.push('!' + e.message.slice(0, 100).replace(/\n/g, ' ')) } await p.waitForTimeout(t ?? 600); l.push(n + ': ' + await p.says()) } console.log(`${d} ${l.join(' | ')}${p.errs.length ? ' ERR ' + p.errs.join(';') : ''}`); await p.context().close() }
 const c = (s, n) => [n ?? s, (p) => p.locator(s).last().click()], k = (x, t) => [x, (p) => p.keyboard.press(x), t], E = k('Escape')
 const ev = c('[data-event-value=a]', 'event')
 await Promise.all([
 run('cal', [ev, c('[data-go=INNER]', 'go'), E, c('[data-t=POP]', 'pop'), E, c('button[aria-haspopup=listbox],[role=combobox]', 'select'), E, E, ev, c('[data-event-value=b]', 'b'), c('[data-event-value=b]', 'b')], { viewport: { width: 1100, height: 760 } }),
 (async () => { for (const m of ['c', 'u']) for (let i = 0; i < 2; i++) await run('all', [['show', (p) => p.evaluate((m) => { window.show({ kind: 'hover', mode: m, key: 1 }) }, m)], ['focus', (p) => p.locator('a[data-t=INNER]').focus(), 900], k('Enter', 900), k('Tab', 900), k('Tab'), k('Tab')]) })(),
 (async () => { for (const [host, kind] of [['hover', 'select'], ['hover', 'dialog'], ['hover', 'popover']]) await run('all', [['show', (p) => p.evaluate(([host, kind]) => { window.show({ host, kind, mode: 'c', key: 1 }) }, [host, kind])], ['hover', (p) => p.locator('[data-t=OUTER]').hover(), 1000], c('[data-t=INNER] button, button[data-t=INNER]', 'in'), E, ['away', (p) => p.mouse.move(850, 700), 900], ['click', (p) => p.mouse.click(850, 700), 700]]) })()])
}
