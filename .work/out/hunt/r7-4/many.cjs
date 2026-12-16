module.exports = async ({ open, dir, tree }) => {
  const st = (p) => p.evaluate(() => ({ kit: gls.map((g) => { const c = g.deref(); return c ? (c.isContextLost() ? 'L' : 'o') : '-' }).join(''), user: (window.mine ?? []).map((c) => (c.isContextLost() ? 'L' : 'o')).join(''), ready: document.querySelectorAll('[data-glass-ready]').length, hosts: document.querySelectorAll('[data-glass-host]').length }))
  // A: the user's own scenes come after ours
  let p = await open('glass-select-basic,switch,glass-button-clear', { viewport: { width: 900, height: 1200 } }); await p.waitForTimeout(2500); console.log('A before', JSON.stringify(await st(p)))
  await p.evaluate(async (n) => { window.mine = []; for (let i = 0; i < n; i++) { const c = document.createElement('canvas'); c.width = c.height = 40; document.body.append(c); const g = c.getContext('webgl2'); mine.push(g); const f = () => { g.clearColor(0, 1, 0, 1); g.clear(g.COLOR_BUFFER_BIT); if (g.isContextLost()) return; requestAnimationFrame(f) }; f(); await new Promise((r) => setTimeout(r, 60)) } }, +(process.env.N ?? 15))
  await p.waitForTimeout(3000); console.log('A after', JSON.stringify(await st(p)))
  await p.screenshot({ path: `${dir}/many-${tree}-A.png` }); await p.context().close()
  // B: carousels
  if (tree === 'main' || process.env.B) { p = await open(['glass-select-basic', 'switch', ...Array(8).fill('glass-carousel-basic')].join(), { viewport: { width: 900, height: 1200 } }); await p.waitForTimeout(8000); console.log('B 8 carousels', JSON.stringify(await st(p))); await p.screenshot({ path: `${dir}/many-${tree}-B.png` }) }
}
