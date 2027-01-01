const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'qt' : 'qm'
  const p = await open('power/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { const l = p.getByRole('navigation').first().getByRole('link', { name: n, exact: true }); if (!(await l.isVisible().catch(() => 0))) { await go(b(/menu|sections/i).first()); await settle(p, 700) } await go((T ? p.getByRole('dialog') : p).getByRole('link', { name: n, exact: true }).first()) }
  await step('use', () => nav('Your use'), 2200); await pic(1)
  await step('car', () => go(b('Where is the car?')), 900); await pic(2)
  const mp = () => b(/^Month/)
  await step('open', () => go(mp()), 900); await step('july', () => go(p.getByRole('gridcell', { name: /Jul/ })), 1500); await pic(3)
  await step('open', () => go(mp()), 900); await step('sept', () => go(p.getByRole('gridcell', { name: /Sep/ })), 1100); await pic(4); await step('again', () => go(b('Try again')), 1500); await pic(5)
  await step('open', () => go(mp()), 900); await step('clear', () => go(b('Clear')), 1000); await pic(6)
  await step('open', () => go(mp()), 900); await step('dec', () => go(b('This month')), 1500); await step('table', () => go(b('As a table')), 400); await pic(7); await settle(p, 1500)
  await step('dark', () => go(b('Dark')), 900); await pic(8); await step('bills', () => nav('Bills'), 2500); await pic(9)
  await step('tax', () => go(p.getByRole('option', { name: 'Taxes' })), 1500); await pic(10)
  await step('dl', async () => { await go(b('Download November')); await go(b('Download October')) }, 900); await pic(11); await settle(p, 1500); await pic(12); await step('oct', () => go(b(/October/)), 2500); await pic(13)
  await step('how', () => nav('How it works'), 800); await step('scroll', () => p.evaluate(() => scrollTo({ top: 700, behavior: 'instant' })), 800); await pic(14); await step('end', () => p.evaluate(() => scrollTo({ top: 1e5, behavior: 'instant' })), 800); await pic(15)
  await p.done()
}
