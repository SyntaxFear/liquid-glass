const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('s/Pick', { nogl: false }); await calm(p, 1500)
  const D = () => p.evaluate(() => [...document.querySelectorAll('[data-rig] [data-mark]')].map((e) => ((e.getAttribute('d') || '').match(/Z/g) || []).length).join())
  await p.getByText('Food!').click(); await calm(p, 1200); const a = await D(); ok('Food alone is orange', a === '1,1,1,1,1,1', 'tiles by path: ' + a); await p.screenshot({ path: __dirname + '/../pick-food.png' })
  await p.getByText('Rent!').click(); await calm(p, 1200); const b = await D(); ok('Rent alone is orange', b === '1,1,1,1,1,1', 'tiles by path: ' + b); await p.screenshot({ path: __dirname + '/../pick-rent.png' })
  await p.done()
}
