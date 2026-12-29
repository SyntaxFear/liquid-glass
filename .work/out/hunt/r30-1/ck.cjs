module.exports = async ({ open, ok, settle }) => {
  for (const part of ['clock', 'radial']) { const p = await open('g/Scene', { in: `Page&part=${part}&frame=Page`, width: 760, height: 640, timeout: 40000 })
  const fr = () => p.evaluate(() => new Promise((r) => { let n = 0, t = performance.now(); const f = () => { n++; if (performance.now() - t < 2000) requestAnimationFrame(f); else r(n / 2) }; requestAnimationFrame(f) }))
  console.log(part, 'fps', await fr(), await fr())
  const box = () => p.evaluate(() => { const e = document.querySelector('[data-glass-item-more]') ?? document.querySelector('main button'); const r = e.getBoundingClientRect(); return [r.x, r.y, r.width] }); for (let i = 0; i < 4; i++) { console.log(JSON.stringify(await box())); await settle(p, 100) }
  let t = Date.now(); await p.locator('[data-glass-item-more], main button[aria-label=Add]').first().click(); console.log('click ms', Date.now() - t); await settle(p, 1500); await p.screenshot({ path: __dirname + `/ck-${part}.png` }); console.log('fps open', await fr()); await p.done() }
}
