// Lost while all is shut, then used. One picture each.
module.exports = async ({ open, dir, tree }) => {
  const T0 = Date.now()
  for (const x of process.env.D.split(',')) { const [d, how = 'button', nth = '0'] = x.split(':')
    if (Date.now() - T0 > 92000) { console.log('left', d); continue }
    const p = await open(d, { viewport: { width: 640, height: 560 } }); await p.waitForTimeout(1200)
    await p.evaluate(() => gls.map((g) => g.deref()).filter(Boolean).forEach((g) => g.getExtension('WEBGL_lose_context')?.loseContext())); await p.waitForTimeout(300)
    const l = p.locator(how === 'hover' ? '[data-stage] a:visible, [data-stage] button:visible' : `[data-stage] ${how}:visible`).nth(+nth), r = await l.boundingBox()
    await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); if (how !== 'hover') { await p.mouse.down(); await p.mouse.up() }
    await p.waitForTimeout(+process.env.W || 8500); await p.screenshot({ path: `${dir}/us-${tree}-${d}.png` })
    console.log(d, how, JSON.stringify(await p.evaluate(() => ({ gls: gls.length, off: document.querySelectorAll('[data-glass-off]').length, ready: document.querySelectorAll('[data-glass-ready]').length }))))
    await p.context().close() }
}
