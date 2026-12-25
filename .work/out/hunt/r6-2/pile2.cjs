const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => { for (const k of ['DLG', 'POP']) for (const end of ['less', 'clear', 'esc']) for (const by of ['mouse', 'touch']) {
  const p = await page(browser, url, 'toasts', by === 'touch' ? { hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } } : {}), l = []; p.setDefaultTimeout(3000)
  const hit = (q) => by === 'touch' ? q.tap() : q.click()
  const step = async (n, f, t = 900) => { try { await f() } catch (e) { l.push('!' + e.message.slice(0, 120).replace(/\n/g, ' ')) } await p.waitForTimeout(t); l.push(n + ': ' + await p.says()) }
  await hit(p.locator(`button[data-t=${k}]`)); await p.waitForTimeout(700); await p.locator('input').last().fill('typed'); for (let i = 0; i < 2; i++) { await hit(p.locator(`[data-toast=${k}]`)); await p.waitForTimeout(600) }
  const spot = await p.evaluate(() => { const r = [...document.querySelectorAll('[data-slot=toast]')].map((e) => e.getBoundingClientRect()).sort((a, b) => b.width - a.width)[0]; return [r.x + 60, r.y + r.height / 2] })
  await step('pile', () => by === 'touch' ? p.touchscreen.tap(...spot) : p.mouse.click(...spot))
  if (end === 'less') await step('less', () => hit(p.getByText('Show less'))); if (end === 'clear') await step('clear', () => hit(p.locator('button[aria-label*=Clear]').first())); if (end === 'esc') await step('esc', () => p.keyboard.press('Escape'))
  await step('Tab', () => p.keyboard.press('Tab')); await step('Escape', () => p.keyboard.press('Escape'))
  console.log(k, end, by, '\n  ' + l.join('\n  ')); await p.context().close() } }
