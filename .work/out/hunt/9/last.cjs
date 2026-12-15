process.env.BARS = '1'
module.exports = async ({ open }) => {
  for (const [d, s] of [['glass-lightbox-basic', 'button'], ['glass-dialog-basic', 'button']]) { const p = await open(d, { width: 700, height: 500, nogl: true }); await p.addStyleTag({ content: 'body{min-height:2000px}' }); await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/gut-${d}.png` }); await p.context().close() }
  // Ticker below the fold, printed.
  const q = await open('glass-table-basic,glass-number-ticker-basic,glass-qr-code-basic,glass-stat-basic,glass-chart-basic', { width: 700, height: 300, nogl: true }); await q.emulateMedia({ media: 'print' }); await q.waitForTimeout(300)
  console.log('ticker', await q.evaluate(() => document.querySelector('[data-stage=glass-number-ticker-basic]').innerText.slice(0, 200).replace(/\n/g, '')), 'qr', await q.evaluate(() => { const e = document.querySelector('[data-stage=glass-qr-code-basic] svg'); return [...e.querySelectorAll('*')].map((x) => getComputedStyle(x).opacity).join().slice(0, 60) })); await q.pdf({ path: __dirname + '/print.pdf', printBackground: true }).catch((e) => console.log(e.message.slice(0, 100)))
}
