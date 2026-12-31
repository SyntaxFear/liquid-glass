const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH
  const p = await open('ward/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, wait: 1200 })
  const N = T ? 'st' : 's', { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { if (T) { await go(b('Toggle sidebar').first()); await settle(p, 600) } await go(p.getByRole('link', { name: n })) }
  const list = (n) => p.getByRole('listbox', { name: n }), opt = (l, n) => list(l).getByRole('option', { name: new RegExp(n) })
  const tree = () => p.getByRole('treeitem').evaluateAll((a) => a.map((e) => e.getAttribute('aria-level') + (e.getAttribute('aria-label') || e.textContent).slice(0, 14)))
  await step('shift', () => nav('Shift')); await pic(1)
  await step('send empty', () => go(b('Set the shift')), 800); await pic(2)
  await step('tick 2, over', async () => { await go(opt('At home', 'Ben')); await go(opt('At home', 'Cleo')); await go(b('Add')) }, 700); await pic(3)
  await step('filter, all, over', async () => { await go(p.getByRole('textbox', { name: /At home/ }).or(p.getByRole('searchbox', { name: /At home/ })).first()); await p.keyboard.type('eva'); await settle(p, 200); await go(p.getByRole('checkbox', { name: /Select all.*At home/i }).first()); await go(b('Add')) }, 700); await pic(4)
  await step('send refused', () => go(b('Set the shift')), 1300); await pic(5)
  await step('back Ben', async () => { await opt('On the ward', 'Ben').dblclick() }, 700)
  await step('send', () => go(b('Set the shift')), 1200); await pic(6)
  await step('team', () => nav('Night team'), 900); await pic(7); console.log(await tree())
  await step('press Cleo', () => go(p.getByRole('tree').getByText('Cleo Marchetti')), 700)
  await step('reports to Jon', async () => { await go(p.getByRole('combobox', { name: /Reports to/ })); await settle(p, 500); await go(p.getByRole('option', { name: 'Jon Halvorsen' })) }, 1000); await pic(8); console.log(await tree())
  await step('press Jon, under Cleo: ring', async () => { await go(p.getByRole('tree').getByText('Jon Halvorsen')); await settle(p, 300); await go(p.getByRole('combobox', { name: /Reports to/ })); await settle(p, 500); await go(p.getByRole('option', { name: 'Cleo Marchetti' })) }, 900); await pic(9); console.log(await tree(), await p.getByRole('combobox', { name: /Reports to/ }).textContent())
  await step('Jon home', () => go(b('Send home')), 900); await pic(10); console.log(await tree())
  await step('undo', () => go(b('Undo')), 1000); await pic(11); console.log(await tree())
  await step('Mira folded', () => (async () => { const t = p.getByRole('tree').getByText('Mira Sokolova'); await go(t); await p.keyboard.press('ArrowLeft') })(), 900); await pic(12)
  await step('back to shift', () => nav('Shift')); await pic(13)
  await step('patients', () => nav('Patients')); await pic(14)
  await step('dismiss', () => go(b('Dismiss')), 700); await step('undo', () => go(b('Undo')), 700); await pic(15)
  await p.done()
}
