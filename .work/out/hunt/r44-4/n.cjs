const { J, slow } = require('./lib.js')
// Next five times at the pace of somebody quick: the page number never goes back
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.ONLY ?? 'Own,Now').split(',')) for (const rate of (process.env.RATES ?? '1,4').split(',').map(Number)) { const p = await open('h/Pdf' + s, { nogl: true, height: 900, wait: 2500 }); await slow(p, rate); const N = await p.getByRole('button', { name: 'Next page' }).boundingBox(); const r = []
  for (let k = 0; k < 2; k++) { const from = await p.evaluate(() => (window.pages = [], window.page)); for (let i = 0; i < 4; i++) { await p.mouse.click(N.x + 10, N.y + 10); await settle(p, 220) } await settle(p, 1500); const [pages, to] = await p.evaluate(() => [window.pages, window.page]); r.push([from, to, pages, to - from === 4 && pages.every((x, i) => !i || x > pages[i - 1])]) }
  ok(`${s} ${rate}x: four Next, twice: four on, never back`, r.every((x) => x[3]), J(r)); await p.done() } }
