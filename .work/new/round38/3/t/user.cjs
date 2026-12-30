const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/User', { nogl: false, height: 700 })
  await S(p, 'user rest', { keep: true })
  await put(p, { user: null }); await settle(p, 120); await put(p, { user: { name: 'Konstantin Weissenberger', email: 'k@example.com' } }); await S(p, 'user another', { keep: true })
  await put(p, { size: 'lg', details: false }); await html(p, { theme: 'dark', dir: 'rtl' }); await S(p, 'user disc dark rtl', { keep: true })
  await put(p, { variant: 'plain', details: true }); await S(p, 'user plain'); await put(p, { variant: 'glass', size: 'md' })
  await p.getByRole('button', { name: /Account/ }).click(); await calm(p, 900); await put(p, { user: null }); await settle(p, 200); await put(p, { user: { name: 'Bo', email: 'bo@example.com', status: 'busy' } }); await html(p, { theme: 'light' }); await calm(p, 1200); await p.screenshot({ path: __dirname + '/../user-open-1.png' })
  await p.keyboard.press('Escape'); await calm(p, 900); await put(p, { defaultOpen: true }); await p.evaluate(() => window.mount(false)); await settle(p, 200); await p.evaluate(() => window.mount(true)); await calm(p, 1500); await p.screenshot({ path: __dirname + '/../user-open-2.png' })
  await p.done()
}
