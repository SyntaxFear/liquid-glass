module.exports = async ({ open, ok, settle }) => {
  const p = await open('g/Scene', { in: `Page&part=clock&frame=Page`, width: 760, height: 640, timeout: 60000 })
  const fr = () => p.evaluate(() => new Promise((r) => { let n = 0, t = performance.now(); const f = () => { n++; if (performance.now() - t < 2000) requestAnimationFrame(f); else r(n / 2) }; requestAnimationFrame(f) }))
  await p.evaluate(() => { window.t = []; let l = performance.now(); const f = () => { const n = performance.now(); if (n - l > 200) window.t.push(Math.round(n - l)); l = n; requestAnimationFrame(f) }; f() })
  const t = Date.now(); await p.locator('[data-glass-item-more]').first().click({ noWaitAfter: true }); console.log('click', Date.now() - t)
  for (let i = 0; i < 4; i++) { console.log('fps', await fr(), JSON.stringify(await p.evaluate(() => window.t.splice(0)))) }
  await p.done()
}
