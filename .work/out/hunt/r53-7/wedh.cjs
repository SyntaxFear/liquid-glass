const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const q = await open('wedding/App', { width: 900, height: 900, theme: 'light', wait: 2500 }); const l = require(D + '/lib.cjs')(x, q, 'hh')
  await l.step('party', () => q.getByRole('radio', { name: 'Party', exact: true }).click(), 1200); await l.step('song', () => q.getByRole('button', { name: 'Late Bus Home', exact: true }).click(), 700)
  await l.step('menu', () => l.b(/More.*Aunt|Aunt.*More/).click(), 1200); await l.pic(1); await l.step('dark', async () => { await q.keyboard.press('Escape'); await l.b('Dark').click() }, 1500); await l.pic(2)
  await q.done()
}
