module.exports = async (x) => {
  const { settle } = x, P = process.env.PHONE, { p, step, b, hit, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs').start(x, 'hall/App', 'h2')
  const nav = async (n) => { if (P) { await hit(p.getByRole('button', { name: /menu/i }).first()); await settle(p, 800) } await hit(p.getByRole('link', { name: n, exact: true }).last()) }
  const dlg = () => p.getByRole('dialog').last()
  await settle(p, 1400)
  await step('new route', () => hit(b('New route')), 900, 'add')
  await step('send empty', () => hit(b('Set it')), 700, 'addempty')
  await step('icon', () => hit(dlg().getByRole('button', { name: /Mark/ })), 900, 'icons')
  await step('pick moon', () => hit(p.getByRole('gridcell', { name: 'moon' }).or(p.getByRole('option', { name: 'moon' })).or(b('moon')).first()), 900)
  await step('name', () => p.getByLabel('Name', { exact: true }).fill('Sunday'))
  await step('tick 2', async () => { await hit(p.getByRole('option', { name: /Kwame/ })); await hit(p.getByRole('option', { name: /Mei/ })); await settle(p, 200); await hit(b(/^Add/)) }, 800, 'setters')
  await step('send same name', () => hit(b('Set it')), 1100, 'same')
  await step('rename send', async () => { await p.getByLabel('Name', { exact: true }).fill('Monday'); await hit(b('Set it')) }, 1700, 'added')
  await p.done()
}
