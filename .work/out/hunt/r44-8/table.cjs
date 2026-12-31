const { stale, cmp } = require('./h.cjs'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => { const t0 = Date.now() - process.uptime() * 1000, g = process.env.G, p = await open('table/All', { width: 520, height: 620, theme: process.env.TH ?? 'light', wait: 4500, quiet: true })
  const done = (process.env.DONE ?? '').split(' '), names = (process.env.C ? process.env.C.split(' ') : await p.evaluate(() => window.names)).filter((c) => !done.includes(c)); let i = 0
  for (const c of names) { if (Date.now() - t0 > +(process.env.LIM ?? 86000)) { console.log('NEXT'); break } i++
    await p.evaluate(([g, c]) => window.show(g, c), [g, c]); await settle(p, 1100); const b = await p.screenshot(); await p.evaluate(() => window.act()); await settle(p, +(process.env.MS ?? 2000)); const a = await p.screenshot(process.env.PIC ? { path: __dirname + `/pic-${g}-${c}.png` } : {}), [ch] = await cmp(p, b, a)
    const [n, m] = await stale(p, settle, 0); console.log(`@ ${g} ${c} ${n} ${m} changed ${ch}`) } await p.done(); ok('ran', true) }
