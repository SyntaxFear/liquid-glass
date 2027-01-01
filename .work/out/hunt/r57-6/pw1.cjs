const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'pt' : 'pm'
  const p = await open('power/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { const l = p.getByRole('navigation').first().getByRole('link', { name: n, exact: true }); if (!(await l.isVisible().catch(() => 0))) { await go(b(/menu|sections/i).first()); await settle(p, 700) } await go((T ? p.getByRole('dialog') : p).getByRole('link', { name: n, exact: true }).first()) }
  await settle(p, 900); await pic(1)
  await step('charge', () => go(b('Charge')), 1500); await step('wash', () => go(b('Wash in the sun')), 1200); await pic(2)
  await step('island', () => go(b(/The car is charging/)), 1200); await pic(3); await step('stop', () => go(b('Stop')), 1200); await pic(4); await step('undo', () => go(b('Undo')), 1300); await pic(5)
  await step('check: read', () => go(b('Read it now')), 1000); await step('early', () => go(b('Send')), 900); await pic(6)
  await step('month', () => go(p.getByRole('dialog').getByRole('button', { name: /For which month/ })), 1000); await pic(7); await step('oct', () => go(p.getByRole('gridcell', { name: /Nov/ })), 900)
  await step('figure', async () => { const i = p.getByRole('textbox'); await go(i); await i.fill('12345'); await i.press('Enter') }, 1300); await pic(8); await step('fix', async () => { const i = p.getByRole('textbox'); await i.fill('22345'); await i.press('Enter') }, 1700); await pic(9)
  await step('see them', () => go(b('See them')), 1000); await pic(10)
  await step('year', () => go(p.getByRole('radio', { name: 'By the year' }).or(p.getByRole('tab', { name: 'By the year' })).first()), 900); await step('night', () => go(b(/Choose Night owl/)), 900); await step('no', () => go(b('Not now')), 900); await pic(11)
  await step('night2', () => go(b(/Night owl/)), 900); await step('yes', () => go(b('Change it')), 1500); await pic(12); await step('night3', () => go(b(/Night owl/)), 900); await step('yes', () => go(b('Change it')), 1500); await pic(13)
  await p.done()
}
