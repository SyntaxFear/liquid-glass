const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('back', {}), { click, b, p } = mk(h); const D = () => p.getByRole('dialog', { name: 'New Member' }).last()
  await click(b('Add')); await h.wait(900)
  for (const l of [() => D().getByRole('combobox', { name: 'Coach' }), () => D().getByRole('button', { name: 'Choose a date' })]) { await click(l()); await h.wait(900)
  console.log(await p.evaluate(() => [...document.querySelectorAll('[popover],dialog')].filter((e) => e.checkVisibility()).map((e) => [e.dataset.slot, e.hasAttribute('data-open'), e.parentElement.dataset.slot ?? e.parentElement.tagName, !!e.parentElement.closest('[data-slot$=dialog-content]'), e.getAttributeNames().join(' ')].join(' | ')).join('\n'))); await p.keyboard.press('Escape'); await h.wait(500) }
  await h.close() }
