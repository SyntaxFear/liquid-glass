const { same, put, page, html, calm, cmp } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('s/' + (process.env.SC ?? 'Above'), { nogl: false }); await calm(p, 1500)
  await p.getByText('More words').click(); await p.mouse.move(2, 2); await calm(p, 2500); await p.screenshot({ path: __dirname + '/../above-1.png' })
  await p.evaluate(() => document.querySelectorAll('[data-glass-host]').forEach((h) => h.dispatchEvent(new Event('glass-measure')))); await calm(p, 1500); await p.screenshot({ path: __dirname + '/../above-2.png' }); const a = require('fs').readFileSync(__dirname + '/../above-1.png'), b = require('fs').readFileSync(__dirname + '/../above-2.png'); const n = await cmp(p, a, b); ok('glass that was pushed down shows what lies behind it now', n.n < 60, n.n + ' px off at ' + n.at); await p.done()
}
