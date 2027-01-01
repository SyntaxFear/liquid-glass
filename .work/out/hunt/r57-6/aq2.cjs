const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'bt' : 'bm'
  const p = await open('aqua/App', { nogl: true, width: T ? 390 : 1200, height: T ? 844 : 860, touch: T, quiet: true })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { const l = p.getByRole('navigation').first().getByRole('link', { name: n, exact: true }); if (!(await l.isVisible().catch(() => 0))) { await go(b(/menu|sections/i).first()); await settle(p, 700) } await go((T ? p.getByRole('dialog') : p).getByRole('link', { name: n, exact: true }).first()) }
  await step('run out', async () => { await go(b(/Eel/).first()); await settle(p, 13000) }, 200); await pic(1)
  await step('jar', () => go(p.getByRole('link', { name: 'Otto and the jar' })), 1200); await pic(2); await step('close', () => p.keyboard.press('Escape'), 1000); await pic(3)
  await step('pass', () => nav('Tickets'), 900); await pic(4); await step('class', () => go(b(/school class|Ask for a day/)), 1000); await step('ask early', () => go(b('Ask')), 800); await pic(5); await step('open', () => go(p.getByRole('dialog').getByRole('button', { name: /About when/ })), 900); await pic(6); await step('march', () => go(p.getByRole('gridcell', { name: /Mar/ })), 800); await step('cancel', () => go(b('Cancel')), 1000); await pic(7); await step('class', () => go(b(/school class|Ask for a day/)), 1000); await pic(8); await step('open', () => go(p.getByRole('dialog').getByRole('button', { name: /About when/ })), 900); await step('march', () => go(p.getByRole('gridcell', { name: /Mar/ })), 800); await step('ask', () => go(b('Ask')), 1200); await pic(9)
  await step('year', () => go(b(/Choose A year|Choose/).nth(1)), 1400); await pic(10); await step('dark', () => go(b('Dark')), 600)
  await step('read', () => nav('About rays'), 800); await step('s', () => p.evaluate(() => scrollTo({ top: 500, behavior: 'instant' })), 800); await pic(11); await step('foot', async () => { const g = b('Visit'); if (await g.isVisible().catch(() => 0)) { await g.scrollIntoViewIfNeeded(); await go(g); await settle(p, 500); await pic(12) } await go(p.locator('footer').getByRole('link', { name: 'Today' })) }, 1200); await pic(13)
  await p.done()
}
