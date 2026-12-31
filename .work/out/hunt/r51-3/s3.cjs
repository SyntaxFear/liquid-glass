const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('shop/Shop', { nogl: true, width: 1280, height: 860, wait: 1200 }), L = console.log
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 120) } }
  const b = (name) => p.getByRole('button', { name, exact: true })
  const cas = p.getByRole('button', { name: /What for/ }); await cas.focus(); await k('Enter'); await settle(p, 500); await k('ArrowRight'); await settle(p, 300); await k('ArrowRight'); await settle(p, 800); await k('Tab'); L('tab', await F(p)); await k('Enter'); await settle(p, 100); { const a = await F(p); ok('while it is fetched again the focus waits on its row', /Blankets/.test(a), a) } await settle(p, 900); const f = await F(p); ok('after Retry the focus is in the row that was asked for, or in its list', /Blankets|Wool/.test(f), f); await shot(p, 's3a'); await k('Escape')
  if (process.env.ONLY) return p.done()
  await b('Put in the bag').click(); await p.getByRole('button', { name: /^Bag/ }).click(); await settle(p, 900); const c = p.getByRole('combobox', { name: 'Send it to' }); await c.fill('jap'); await settle(p, 300); await k('Enter'); await b('Order').click(); await settle(p, 1100); await shot(p, 's3b'); await c.fill('uk'); await settle(p, 300); await k('Tab'); await settle(p, 900); L(await p.getByText('Not to Japan this week.').count(), await c.getAttribute('aria-invalid')); await shot(p, 's3c')
  await p.done()
}
