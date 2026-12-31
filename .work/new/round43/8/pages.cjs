const { stale } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => { const t0 = Date.now(); for (const s of process.env.S.split(' ')) { if (Date.now() - t0 > 90000) { console.log('NOT RUN', s); continue }
  const p = await open((process.env.F ?? 'pages') + '/' + s, { width: +(process.env.W ?? 520), height: 620, theme: process.env.TH ?? 'light', reduced: !!process.env.RED, wait: +(process.env.WAIT ?? 1200), quiet: true }); await p.evaluate(() => window.act()); await settle(p, +(process.env.MS ?? 2600))
  const [n, m] = await stale(p, settle, process.env.PIC ? __dirname + '/pic-' + s : 0); ok(`${s}`, n < 60, `${n} px off, most ${m}`); await p.done() } }
