const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { for (const reduced of [false, true]) { const h = await open('small', { reduced }), { click, b, key, step, p } = mk(h)
  await step('open by key', async () => { await p.getByRole('button', { name: 'Open the cart' }).focus(); await key('Enter') })
  console.log('behind the dim, inert:', await p.evaluate(() => [...document.querySelectorAll('button')].filter((e) => /Add to cart|One/.test(e.textContent)).map((e) => e.textContent.slice(0, 11) + ' ' + !!e.closest('[inert]')).join(', ')))
  for (let i = 0; i < 6; i++) await step('Tab', () => key('Tab'))
  await step('Out', async () => { await b('Out Tea').focus(); await key('Enter') }); await step('Confirm', () => click(b('Confirm'))); await step('Enter', () => key('Enter'))
  console.log(h.errs.join('|')); await h.close() } }
