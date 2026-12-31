const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('dash/Dash', { nogl: true, width: 390, height: 844, touch: true, wait: 2200, quiet: true }), L = console.log
  await p.getByRole('list', { name: 'Events' }).getByRole('button').nth(2).tap(); await settle(p, 900); const s = p.getByRole('textbox', { name: 'Search in it' }).or(p.getByRole('searchbox', { name: 'Search in it' })), n = () => p.getByRole('treeitem').count(); L(await n()); await s.fill('oslo'); await settle(p, 400); L(await n()); await p.keyboard.press('Escape'); await settle(p, 700); L('escape in the search: sheet', await p.getByRole('dialog').count(), 'rows', await n(), JSON.stringify(await s.inputValue().catch(() => '-'))); await p.getByRole('button', { name: 'Copy all' }).tap(); await settle(p, 300); L(await F(p)); await shot(p, 'j1'); await p.done()
}
