// D=demo,demo node try.cjs main pics.cjs : light, dark, phone with real glass
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports = async ({ open, browser }) => { const f = []
  for (const d of process.env.D.split(',')) for (const [n, o] of [['light', { width: 760, height: 560 }], ['dark', { theme: 'dark', width: 760, height: 560 }], ['phone', { phone: true, deviceScaleFactor: 1 }]]) {
    const p = await open(d, o); const x = `/tmp/r247-${d}-${n}.png`; await p.screenshot({ path: x }); f.push([d + ' ' + n, x]); const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (w > 0) console.log('WIDE', d, n, w); await p.context().close() }
  await L.montage(browser, process.env.OUT || '/tmp/r247.png', 6, 330, f) }
