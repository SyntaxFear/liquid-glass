module.exports = async (x) => {
  const { settle } = x, P = process.env.PHONE, { p, step, b, hit, pic, key } = await require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs').start(x, 'kiosk/App', process.env.GL ? 'k2gl' : 'k2')
  const bar = (n) => hit(p.getByRole('tablist', { name: 'Aquarium' }).getByRole('tab', { name: n }))
  const keys = async (s) => { for (const c of s) { await hit(p.getByRole('group', { name: /keyboard/i }).last().getByRole('button', { name: c === ' ' ? /space/i : c, exact: c !== ' ' })); await settle(p, 60) } }
  const val = async (n) => console.log('   ', n, '=', await p.getByLabel(n, { exact: true }).first().inputValue())
  const del = () => hit(p.getByRole('group', { name: /keyboard/i }).last().getByRole('button', { name: /^(Delete|Backspace)/ }))
  await settle(p, 1400)
  await step('evenings', () => bar('Evenings'), 1100)
  await step('name', async () => { await hit(p.getByLabel('Name on the badge')); await keys(['Shift']); await keys('M'); await keys('ina') }, 400, 'name'); await val('Name on the badge')
  await step('voucher', async () => { await hit(p.getByLabel('Voucher', { exact: true })); await keys(['a', 'b', '123', '1', '2', 'ABC']) }, 400, 'code'); await val('Voucher')
  await step('a letter in the middle', async () => { await p.getByLabel('Voucher', { exact: true }).evaluate((e) => e.setSelectionRange(5, 5)); await del(); await keys('z') }, 400); await val('Voucher')
  await step('people', async () => { await hit(p.getByLabel('People', { exact: true })); await key('End'); await del(); await keys(['123', '3', 'ABC']) }, 400, 'people'); await val('People')
  await step('filter with keys', async () => { await hit(p.getByPlaceholder('Filter').first()); await keys('sat') }, 500, 'filter')
  await step('tick and add', async () => { const o = p.getByRole('option', { name: /Saturday/ }); P ? (await o.tap(), await hit(b('Add'))) : await o.dblclick() }, 700)
  await step('badge search', async () => { await hit(p.getByPlaceholder('Search icons')); await keys('moo') }, 500, 'badge'); await step('return', () => keys(['done']), 700, 'badged')
  await step('wish', async () => { await hit(p.getByLabel('A wish')); await keys(['h', 'i', 'done', 'o', 'k']) }, 500, 'wish'); await val('A wish')
  await step('send from name', async () => { await hit(p.getByLabel('Name on the badge')); await keys(['done']) }, 1300, 'refused')
  await step('mend', async () => { await key('End'); await del(); await keys(['123', '7', 'ABC', 'done']) }, 1500, 'ticket'); 
  await step('copy', () => hit(b(/^Copy/)), 400)
  await step('change', () => hit(b('Change it')), 900, 'change'); await val('Name on the badge'); await val('Voucher')
  await step('buy', () => hit(b('Buy')), 1400, 'ticket2'); await step('new', () => hit(b('New visitor')), 900, 'fresh'); await step('buy empty', () => hit(b('Buy')), 800, 'empty')
  await step('other tab and back', async () => { await bar('Sea'); await settle(p, 500); await bar('Evenings') }, 900)
  await p.done()
}
