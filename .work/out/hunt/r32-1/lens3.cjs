const u = require('fs').readFileSync(__dirname + '/rest.cjs', 'utf8').match(/one\/Width&w=340[^`]*/)[0]
const P = (o) => encodeURIComponent(JSON.stringify(o)); const url = eval('`' + u.replace(/\$\{P\(/, '${P(') + '`')
module.exports = async ({ open }) => { const N = +(process.env.N ?? 10); const all = []; const t0 = Date.now()
  const page = async (r) => { const p = await open(url, { width: 1500, height: 1750, wait: 2500, quiet: true, timeout: 90000 }); for (const i of [0, 1, 2]) { const b = await p.locator('[data-card=yuki]').boundingBox(); await p.screenshot({ timeout: 90000, path: `/tmp/r32-1-lens-${String(r).padStart(2, 0)}-${i}.png`, clip: { x: b.x - 10, y: b.y - 10, width: 170, height: 75 } }); if (i < 2) await p.waitForTimeout(i ? 4000 : 1500) } console.log(r, Date.now() - t0); await p.done() }
  const par = +(process.env.PAR ?? 1); for (let r = 0; r < N; r += par) await Promise.all(Array.from({ length: par }, (_, k) => page(r + k))) }
