// The context is lost while all is shut; then things are opened for the first time.
module.exports = async ({ open, dir, tree }) => {
  for (const d of (process.env.D ?? 'glass-select-basic,glass-dropdown-menu-basic').split(',')) {
    const p = await open(d, { viewport: { width: 640, height: 560 } }); await p.waitForTimeout(2500)
    if (!process.env.KEEP) await p.evaluate(() => gls.map((g) => g.deref()).filter(Boolean).forEach((g) => g.getExtension('WEBGL_lose_context')?.loseContext()))
    await p.waitForTimeout(500)
    const see = () => p.evaluate(() => { const o = document.querySelector('[role=option],[role=menuitem],[role=dialog] button'); const w = o && (() => { let op = 1, vis = true; for (let e = o; e; e = e.parentElement) { const s = getComputedStyle(e); op *= +s.opacity; if (s.visibility === 'hidden') vis = false } const r = o.getBoundingClientRect(); return { op: +op.toFixed(2), vis, x: Math.round(r.x), y: Math.round(r.y), text: o.textContent.slice(0, 20) } })(); return { exp: document.querySelector('[data-stage] button').getAttribute('aria-expanded'), row: w, raf: probe().raf, gls: gls.length, draws: probe().draws, ready: document.querySelectorAll('[data-glass-ready]').length } })
    const r = await p.locator('[data-stage] button:visible').first().boundingBox()
    await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2)
    for (const w of [3000, 5000, 6000]) { await p.waitForTimeout(w); console.log(tree, d, w, JSON.stringify(await see())) }
    await p.screenshot({ path: `${dir}/lm-${tree}-${d}.png` })
    await p.keyboard.press('Escape'); await p.waitForTimeout(1500)
    await p.screenshot({ path: `${dir}/lm-${tree}-${d}-shut.png` })
    await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await p.waitForTimeout(3000); console.log(tree, d, 'again', JSON.stringify(await see())); await p.screenshot({ path: `${dir}/lm-${tree}-${d}-again.png` })
    await p.context().close()
  }
}
