const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  let p = await open('rental/App', { theme: 'dark', width: 1280, height: 860, wait: 2500 })
  await pic(p, 'r4a'); await p.getByRole('button', { name: 'Theme' }).click(); await settle(p, 1200); await pic(p, 'r4b')
  await p.getByRole('link', { name: 'After a bump' }).click(); await settle(p, 2000); await p.getByText('Take a photo').first().hover({ force: true }); await settle(p, 1500); await pic(p, 'r4c')
  await p.getByRole('button', { name: 'Theme' }).click(); await settle(p, 1500); await pic(p, 'r4d')
  await p.done()
  p = await open('rental/App', { theme: 'dark', nogl: true, width: 1280, height: 860 }); await pic(p, 'r4e'); await p.done()
}
