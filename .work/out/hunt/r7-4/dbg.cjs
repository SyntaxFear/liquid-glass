module.exports = async ({ open, dir }) => {
  const p = await open(process.env.D ?? 'glass-select-basic', { viewport: { width: 640, height: 560 } }); await p.waitForTimeout(3000)
  await p.evaluate(() => { window.host = document.querySelector('[data-stage] button'); window.st = () => { const r = host.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { r: [r.x, r.y, r.width, r.height].map((x) => +x.toFixed(2)), at: e?.tagName + ' ' + e?.className?.toString().slice(0, 60), vis: getComputedStyle(host).visibility, op: getComputedStyle(host).opacity, raf: probe().raf, ready: !!document.querySelector('[data-glass-ready]') } } })
  console.log(JSON.stringify(await p.evaluate(() => st())))
  await p.evaluate(() => gls.map((g) => g.deref()).filter(Boolean).forEach((g) => g.getExtension('WEBGL_lose_context')?.loseContext()))
  for (let i = 0; i < 3; i++) { await p.waitForTimeout(600); const t = Date.now(); console.log(JSON.stringify(await p.evaluate(() => st())), Date.now() - t) }
  try { await p.locator('[data-stage] button:visible').first().click({ timeout: 6000 }) } catch (e) { console.log(e.message.slice(0, 1500)) }
  await p.waitForTimeout(1500); console.log(JSON.stringify(await p.evaluate(() => ({ ...st(), exp: host.getAttribute('aria-expanded'), n: document.querySelectorAll('[role=option]').length, gls: gls.length }))))
  await p.screenshot({ path: `${dir}/dbg.png` })
}
