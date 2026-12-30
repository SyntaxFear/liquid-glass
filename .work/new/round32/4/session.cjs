module.exports = async ({ open, ok, settle }) => {
  const O = { nogl: !process.env.GL, dir: process.env.RTL ? 'rtl' : 'ltr', reduced: !!process.env.STILL, ...(process.env.PHONE ? { width: 390, touch: true } : {}) }
  const seen = (p) => p.evaluate(() => { const l = document.querySelector('[role=tablist]'), t = l.querySelector('[aria-selected=true]'); if (!t) return { none: 1 }; const a = l.getBoundingClientRect(), b = t.getBoundingClientRect(); return { left: Math.round(b.left - a.left), right: Math.round(a.right - b.right), sl: Math.round(l.scrollLeft), sw: l.scrollWidth, name: t.textContent.slice(0, 7) } })
  const check = async (p, name) => { const s = await seen(p); ok(name, s.left > -3 && s.right > -3, JSON.stringify(s)) }
  const go = async (d, ...names) => { const p = await open('session/' + d, O); for (const n of names) { await p.getByText(n, { exact: true }).click(); await settle(p, 1100); await check(p, `${d}: ${n}`) } return p }
  let p = await go('Session', 'Restore', 'Last', 'Restore'); await p.getByText('None', { exact: true }).click(); await settle(p, 500); await p.getByText('Restore', { exact: true }).click(); await settle(p, 1100); await check(p, 'Session: emptied, restored'); await p.screenshot({ path: __dirname + '/bt-session.png', clip: { x: 0, y: 0, width: O.width ?? 600, height: 130 } }); await p.done()
  p = await go('Address', 'Restore'); await p.done()
  p = await go('Projects', 'Other', 'First', 'Other'); await p.screenshot({ path: __dirname + '/bt-projects.png', clip: { x: 0, y: 0, width: O.width ?? 600, height: 130 } }); await p.done()
  p = await go('Projects', 'Other last', 'First', 'More of these', 'Sorted', 'Other'); await p.done()
  for (const n of ['Other g', 'Other b', 'Other last']) { p = await go('Projects', n, 'First', n); await p.done() }
  p = await go('More', 'Before', 'After'); await p.done()
  p = await open('session/Alone', O); await settle(p, 1500); await check(p, 'Alone'); await p.done()
  p = await open('session/Fetched', O); await settle(p, 1500); await check(p, 'Fetched'); await p.done()
}
