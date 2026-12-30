const u = require('fs').readFileSync(__dirname + '/rest.cjs', 'utf8').match(/one\/Width&w=340[^`]*/)[0]
const P = (o) => encodeURIComponent(JSON.stringify(o)); const url = eval('`' + u.replace(/\$\{P\(/, '${P(') + '`')
module.exports = async ({ open }) => { for (const r of [0, 1]) { const p = await open(url, { width: 1500, height: 1750, wait: 100, quiet: true }); const t0 = Date.now()
  for (let i = 0; i < 9; i++) { const b = await p.locator('[data-card=yuki]').boundingBox(); await p.screenshot({ timeout: 60000, path: `/tmp/r32-1-lens-${r}-${i}.png`, clip: { x: b.x - 60, y: b.y - 60, width: 260, height: 160 } }); console.log(r, i, Date.now() - t0); await p.waitForTimeout(1200) } await p.done() } }
