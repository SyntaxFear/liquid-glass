// a menu shut by a press outside: where is the focus? on the page, in a dialog, in a sheet
const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('plan', {}), { click, b, key, step, p } = mk(h)
  await step('dropdown', () => click(b('Project menu'))); await step('outside', () => p.mouse.click(700, 70)); await step('Tab', () => key('Tab'))
  await click(p.getByRole('tab', { name: 'Board' }).or(p.getByRole('radio', { name: 'Board' })).last()); await h.wait(900)
  await step('card menu', () => click(b('More for Paint samples'))); await step('outside', () => p.mouse.click(700, 60)); await step('Tab', () => key('Tab'))
  await step('due popover', () => click(p.getByRole('button', { name: '12-25' }).last())); await h.shot('o5-due'); await step('outside', () => p.mouse.click(700, 60)); await step('Tab', () => key('Tab'))
  await h.close() }
