const { arm, gc } = require('./lib5.cjs')
module.exports = async ({ open, ok, browser, settle }) => {
  arm(browser); const p = await open('rig/Rig', {}); const n = process.env.ONLY, o = process.env.OPEN ? { defaultOpen: true } : {}
  const cyc = (k, wait) => p.evaluate(async ({ n, k, o, wait }) => { for (let i = 0; i < k; i++) { rig({ name: n, p: o, on: true }); await new Promise((r) => setTimeout(r, wait)); rig({ on: false }); await new Promise((r) => setTimeout(r, 30)) } }, { n, k, o, wait })
  const out = []; for (let i = 0; i < 6; i++) { await cyc(+process.env.K || 8, +process.env.WAIT || 60); await settle(p, 1500); const d = await gc(p); await settle(p, 500); const e = await gc(p); out.push(`${d.nodes}/${d.jsEventListeners} ${e.nodes}/${e.jsEventListeners}`) }
  console.log(n, o.defaultOpen ?? '', process.env.WAIT ?? 60, out.join('  |  '), JSON.stringify(await p.evaluate(() => __m()))); await p.done()
}
