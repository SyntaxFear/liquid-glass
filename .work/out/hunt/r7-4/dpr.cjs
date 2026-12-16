// Zoom 200% (the window half as wide in CSS px, twice the ratio), and a window dragged to another screen (only the ratio).
module.exports = async ({ open, dir, tree }) => {
  const ids = (process.env.D ?? 'switch,range-slider,checkbox,progress,glass-button-clear,glass-select-basic,glass-tabs-basic').split(',')
  const p = await open(ids.join(), { viewport: { width: 1000, height: 1800 } }); await p.waitForTimeout(4000)
  const s = await p.context().newCDPSession(p); await p.evaluate(() => { window.rs = 0; addEventListener('resize', () => rs++) })
  const look = () => p.evaluate(() => { const o = {}; for (const c of document.querySelectorAll('[data-stage] canvas')) { const r = c.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) continue; const d = c.closest('[data-stage]').dataset.stage; (o[d] ??= []).push(+(c.width / c.offsetWidth).toFixed(2)) } return JSON.stringify({ dpr: devicePixelRatio, iw: innerWidth, resizes: rs, ...o }) })
  console.log('at 1:', await look())
  const set = async (n, m) => { await s.send('Emulation.setDeviceMetricsOverride', { mobile: false, ...m }); await p.evaluate(() => new Promise((r) => { let i = 0; const f = () => (document.body.style.outline = (++i % 2) + 'px solid transparent', i < 30 ? requestAnimationFrame(f) : r()); f() })); await p.waitForTimeout(1500); console.log(n, await look()) }
  await set('other screen x2:', { width: 1000, height: 1800, deviceScaleFactor: 2 })
  if (0) await p.screenshot({ path: `${dir}/dpr-${tree}.png`, clip: { x: 70, y: 0, width: 860, height: 1200 } })
  await set('back to 1:', { width: 1000, height: 1800, deviceScaleFactor: 1 })
  await set('zoom 200%:', { width: 500, height: 900, deviceScaleFactor: 2 })
  if (process.env.PIC) require('fs').writeFileSync(`${dir}/dpr-${tree}.png`, Buffer.from((await s.send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
  await p.mouse.move(250, 200); await p.mouse.wheel(0, 300); await p.waitForTimeout(1500); console.log('after a move and a scroll', await look())
}
