module.exports = async ({ open, ok }) => {
  const at = (p) => p.evaluate(() => { const c = document.querySelector('[data-glass-hotspot-card]'); if (!c) return null; const r = c.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round) })
  const whole = (r, w) => !!r && r[0] >= 0 && r[2] <= w
  for (const s of ['Right', 'Left', 'Kept', 'Bottom']) for (const width of [390, 1000]) { const p = await open('hot/' + s, { nogl: true, width, height: 700 }); const r = await at(p); ok(`${s} ${width}: the card is whole`, whole(r, width), String(r)); if (s === 'Right' && width === 390) await p.screenshot({ path: '/home/user/liquid-glass/.work/out/hunt/r38-6/x-hot.png' }); await p.done() }
  const p = await open('hot/Shut', { nogl: true, width: 390, height: 700 }); await p.getByRole('button', { name: 'Sail' }).click(); await p.waitForTimeout(700); ok('pressed at 390: whole', whole(await at(p), 390), String(await at(p))); await p.done()
  const q = await open('hot/Shut', { nogl: true, width: 844, height: 390 }); await q.getByRole('button', { name: 'Sail' }).click(); await q.waitForTimeout(700); await q.setViewportSize({ width: 390, height: 844 }); await q.waitForTimeout(900); ok('open as the phone is turned: whole', whole(await at(q), 390), String(await at(q))); await q.done()
}
