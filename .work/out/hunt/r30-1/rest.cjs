module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'Bare,OnPanel,OnItem').split(',')) { const p = await open('tl/' + s, { width: 760, height: 640, timeout: 60000 })
  const fr = () => p.evaluate(() => new Promise((r) => { let n = 0, t = performance.now(); const f = () => { n++; if (performance.now() - t < 1500) requestAnimationFrame(f); else r(Math.round(n / 1.5)) }; requestAnimationFrame(f) }))
  const t = Date.now(); await p.locator('main button[aria-haspopup]').first().click(); const c = Date.now() - t; await settle(p, 45000); console.log(s, 'click', c, 'fps after 3 s', await fr(), await fr()); await p.done() }
}
