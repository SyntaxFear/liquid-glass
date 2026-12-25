// the rest: after the first press the second closes the dialog; alert, sheet, menu in a sheet, popover in dialog, page's own popover; a tooltip by keyboard
const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('back', {}), { click, b, key, step, p } = mk(h); const S = () => p.getByRole('dialog', { name: /Edit/ }).last()
  await click(p.getByRole('table').getByRole('checkbox').nth(1)); await h.wait(500)
  for (const [n, l] of [['Coach', () => S().getByRole('combobox', { name: 'Coach' })], ['From', () => S().getByRole('button', { name: 'Choose a date' })], ['Rooms', () => S().getByRole('combobox', { name: 'Rooms' })], ['Colour', () => S().getByRole('button', { name: /color/i })], ['More', () => S().getByRole('button', { name: 'More', exact: true })], ['Empty', () => S().getByRole('button', { name: 'Empty accounts' })]]) {
    if (!await S().isVisible().catch(() => false)) { await click(b('Edit')); await h.wait(900) }
    await step('sheet: ' + n, () => click(l())); await step(' dim', () => p.mouse.click(60, 400)); if (await S().isVisible().catch(() => false)) await step(' dim again', () => p.mouse.click(60, 400)) }
  await h.close() }
