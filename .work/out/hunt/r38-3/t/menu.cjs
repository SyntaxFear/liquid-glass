const { same, put, page, html, calm, cmp } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('s/MenuOpen', { nogl: false, height: 400 }); await p.getByRole('button', { name: 'Options' }).click(); await p.mouse.move(2, 300); await calm(p, 1500); await p.screenshot({ path: __dirname + '/../menu-1.png' }); await p.keyboard.press('Escape'); await calm(p, 900)
  await put(p, { defaultOpen: true }); await p.evaluate(() => window.mount(false)); await settle(p, 200); await p.evaluate(() => window.mount(true)); await calm(p, 1500); await p.screenshot({ path: __dirname + '/../menu-2.png' }); const f = require('fs'), a = f.readFileSync(__dirname + '/../menu-1.png'), b = f.readFileSync(__dirname + '/../menu-2.png'), d = await cmp(p, a, b); ok('open from the start looks as opened by hand', d.n < 60, d.n + ' px off at ' + d.at); await p.done()
}
