const { stale } = require('./h.cjs')
// stop: the busy thing is held still before the two pictures, so that only the glass differs
module.exports = async ({ open, ok, settle }) => { const t0 = Date.now(); for (const s of process.env.S.split(' ')) { if (process.uptime() > 80) { console.log('NOT RUN', s); continue }
  const p = await open((process.env.F ?? 'never') + '/' + s, { width: +(process.env.W ?? 520), height: 620, theme: process.env.TH ?? 'light', wait: +(process.env.WAIT ?? 4000), quiet: true })
  await p.evaluate(() => { window.gaps = []; let t = performance.now(); new MutationObserver(() => { const n = performance.now(); window.gaps.push(Math.round(n - t)); t = n }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['style'] }); window.act() })
  await settle(p, +(process.env.MS ?? 2500)); const g = await p.evaluate(() => { window.STOP = 1; return { n: gaps.length, over80: gaps.filter((x) => x > 80).length, max: Math.max(...gaps) } }); 
  const [n, m] = await stale(p, settle, process.env.PIC ? __dirname + '/pic-' + s : 0); ok(s, n < 60, `${n} px off, most ${m} ${JSON.stringify(g)}`); await p.done() } }
