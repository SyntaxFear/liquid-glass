module.exports = async ({ open }) => { const p = await open('sweep/One', { nogl: true, width: 390, height: 760, wait: 300 })
  for (const set of ['docs', 'three', 'flat']) for (const h of [240, 320]) for (const w of [262, 278, 294, 326]) {
    await p.setViewportSize({ width: w + 32, height: 760 }); await p.evaluate((n) => { window.name = n }, `${set} ${h} ${w}`); await p.reload(); await p.waitForSelector('[data-mark]', { state: 'attached' }); await p.waitForTimeout(700)
    await p.getByRole('slider').focus(); const out = [], all = []
    const n = await p.evaluate(() => document.querySelectorAll('table tbody tr').length)
    for (let i = 0; i < n; i++) { if (i) await p.keyboard.press('ArrowDown'); await p.waitForTimeout(260); const r = await p.evaluate(() => { const c = document.querySelector('[data-glass-reading] .group\\/glass'); if (!c) return null; const room = c.closest('.isolate[style]') ?? c.closest('[data-glass-reading]').parentElement; return [c.querySelector('p').textContent, Math.round(c.getBoundingClientRect().bottom - c.closest('[data-glass-reading]').getBoundingClientRect().bottom)] }); all.push(r ? r[1] : null); if (r && r[1] > 20) out.push(r) }
    console.log(set, h, w, 'past the foot by more than 20 px:', out.length, 'of', n, JSON.stringify(out), 'all', all.join()) }
  await p.done() }
