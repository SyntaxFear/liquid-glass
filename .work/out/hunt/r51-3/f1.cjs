const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('desk/Fonts', { nogl: true, wait: 900, quiet: true }), L = console.log, door = () => p.getByTestId('door').getAttribute('style')
  const f = p.getByRole('combobox', { name: 'Letters on your door' })
  for (const wait of [900, 2500]) { await f.click(); await settle(p, wait); L('list', await said(p)); await p.getByRole('option', { name: 'Serif Two' }).click(); await settle(p, 100); L(await said(p), await door(), await f.inputValue()); await settle(p, 600); L('later', await said(p), await door(), await f.inputValue(), await p.getByRole('option').count()); await f.click(); await settle(p, 700); L('opened', await said(p), await door()); await p.getByRole('option', { name: 'Round One' }).click(); await settle(p, 700); L(await said(p), await door()) }
  await p.done()
}
