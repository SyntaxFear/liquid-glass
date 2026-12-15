const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('back', {}), { click, b, p } = mk(h)
  await click(p.getByRole('table').getByRole('checkbox').nth(1)); await h.wait(500); await click(b('Edit')); await h.wait(900); await click(p.getByRole('dialog').getByRole('combobox', { name: 'Coach' })); await h.wait(700)
  console.log(await p.evaluate(() => [...document.querySelectorAll('[popover],dialog')].filter((e) => e.checkVisibility()).map((e) => [e.dataset.slot, e.hasAttribute('data-open'), e.parentElement.dataset.slot ?? e.parentElement.tagName].join(' | ')).join('\n')))
  await h.close() }
