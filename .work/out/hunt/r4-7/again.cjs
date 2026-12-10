const { page } = require('./util.cjs')
const OPEN = '[role=dialog]:not([data-closed]),[role=alertdialog]:not([data-closed]),[role=tooltip],[data-glass-host][data-open]'
module.exports = async ({ browser, url }) => { for (const strict of [1, 0]) for (const k of ['dialog', 'alert', 'sheet', 'hover', 'popover']) {
  const p = await page(browser, url, 'ic-' + k, { strict }); const vis = () => p.evaluate((q) => [...document.querySelectorAll(q)].filter((e) => e.getBoundingClientRect().width).map((e) => e.textContent.slice(0, 6) + (e.closest('[inert]') ? '(inert)' : '')).join(','), OPEN)
  await p.evaluate(() => window.set(true)); await p.waitForTimeout(700); const t = p.locator('[data-t]'); await (k === 'hover' ? t.hover() : t.click()); await p.waitForTimeout(700); const a = await vis(); await p.evaluate(() => window.set(false)); await p.waitForTimeout(1200); const l = await p.log()
  await p.evaluate(() => window.set(true)); await p.waitForTimeout(1000); const b = await vis(), l2 = await p.log(); await p.mouse.move(3, 3); await p.waitForTimeout(600); const l3 = await p.log(); await p.keyboard.press('Escape'); await p.waitForTimeout(700); const c = await vis(), l4 = await p.log(); await p.keyboard.press('Escape'); await p.waitForTimeout(700)
  console.log(strict ? 'strict' : 'plain ', k, '|', a, '|', l, '| again', b, l2, '| mouse', l3, '| esc', c, l4, '| esc', await vis(), await p.log(), p.errs); await p.context().close()
} }
