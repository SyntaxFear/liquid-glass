// Reduced motion: nothing of the card moves, it only fades.
module.exports = async ({ open, ok }) => {
  const p = await open('red/Basic', { nogl: true, reduced: true }); await p.evaluate(() => { window.seen = []; const go = () => { const c = document.querySelector('[data-glass-hotspot-card]'); if (c) { const r = c.getBoundingClientRect(); seen.push([r.x, r.y, r.width, +getComputedStyle(c).opacity]) } requestAnimationFrame(go) }; go() })
  await p.click('[aria-label=Hull]'); await p.waitForTimeout(600); const s = await p.evaluate(() => seen); const last = s.at(-1); const m = s.filter((x) => x[3] > 0 && Math.hypot(x[0] - last[0], x[1] - last[1], x[2] - last[2]) > 0.6)
  ok('fades and does not move', !m.length && s.some((x) => x[3] < 1), JSON.stringify([m.length, s.length, s.map((x) => x[3]).slice(0, 8)])); await p.done()
}
