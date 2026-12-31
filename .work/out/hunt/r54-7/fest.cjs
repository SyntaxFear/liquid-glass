const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !process.env.MOUSE
  const p = await open('fest/App', { nogl: true, width: T ? 390 : 1100, height: T ? 844 : 900, touch: T, wait: 1000 })
  const N = T ? 'f' : 'fm', { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const dock = p.getByRole('toolbar', { name: 'Plan' }), tab = (n) => go(p.getByRole('radio', { name: n }))
  await pic(1); await step('go to 3 more', async () => { for (let i = 0; i < 4; i++) await go(b('Go').first()) }, 900); await pic(2); console.log(await dock.getByRole('button').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') || e.textContent)))
  await step('Wood first', () => go(b('First').nth(3)), 900); await pic(3)
  await step('Tent by the dock, leave meanwhile', async () => { await go(dock.getByRole('button', { name: /^Tent/ })) }, 1200); await pic(4)
  await step('sing', () => go(b('Sing along')), 1100); await pic(5); await step('Georgian', async () => { await go(p.getByRole('combobox', { name: 'Words' })); await settle(p, 500); await go(p.getByRole('option').nth(1)) }, 900); await pic(6)
  await step('press a line', () => go(p.getByText('სტრიქონი 10,')), 1200); await pic(7); await step('done', () => go(b('Done')), 900)
  await step('packing', () => go(dock.getByRole('button', { name: /^Packing/ })), 900); await pic(8)
  await step('all in', async () => { for (let i = 0; i < 3; i++) { await go(b('It is in').first()); await settle(p, 700) } }, 700); await pic(9)
  await step('one more', () => go(b('One more thing')), 900); await pic(10); await step('untick Boots', () => go(p.getByRole('checkbox', { name: /Boots/ })), 800); await pic(11)
  await step('said', () => tab('Said'), 900); await pic(12); await step('mud, mud, mud', async () => { for (let i = 0; i < 3; i++) await go(b('mud')) }, 1200); await pic(13)
  await step('dark, on now', async () => { await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await tab('On now') }, 900); await step('leave all', async () => { for (let i = 0; i < 5; i++) await go(b('Leave').first()) }, 900); await pic(14)
  await p.done()
}
