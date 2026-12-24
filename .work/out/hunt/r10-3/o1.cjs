const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('back', { theme: process.env.THEME, gl: !!process.env.GL }), { click, b, key, step, p } = mk(h); const D = () => p.getByRole('dialog', { name: 'New Member' }).last()
  const T = [['Country', () => D().getByRole('button', { name: /Country/ }).or(D().getByRole('combobox', { name: /Country/ })).first()], ['Plan combobox', () => D().getByRole('combobox', { name: 'Plan' })], ['Rooms', () => D().getByRole('combobox', { name: 'Rooms' })], ['Born', () => D().getByRole('button', { name: 'Choose a date' })], ['Pause', () => D().getByRole('button', { name: 'Choose the dates' })], ['Comes at', () => D().getByRole('button', { name: 'Choose a time' })], ['Coach select', () => D().getByRole('combobox', { name: 'Coach' })], ['Colour', () => D().locator('[data-slot=color-picker-trigger],button[aria-haspopup=dialog]').last()]]
  for (const [n, l] of T) { if (!await D().isVisible().catch(() => false)) { await click(b('Add')); await h.wait(900) }
    await step(n + ' open', () => click(l())); await step(n + ' > press on the dim', () => p.mouse.click(60, 400)) }
  await h.close() }
