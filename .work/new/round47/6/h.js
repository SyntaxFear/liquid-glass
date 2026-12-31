const J = JSON.stringify
module.exports = (p, settle, f) => {
  const s = (ms) => settle(p, ms)
  const heard = () => p.evaluate(() => { const h = window.log ?? []; window.log = []; return JSON.stringify(h) })
  const here = () => p.evaluate(() => { const a = document.activeElement; return a.tagName + ':' + (a.getAttribute('aria-label') || a.textContent || a.name || a.id || '').slice(0, 30) })
  const B = (n) => p.getByRole('button', { name: n })
  const hit = (l) => (f ? l.tap({ force: true }) : l.click({ force: true }))
  const K = async (...k) => { for (const x of k) { await p.keyboard.press(x); await s(70) } }
  const to = async (r, n = 30) => { for (let i = 0; i < n; i++) { if (r.test(await here())) return true; await K('Tab') } console.log('  !! Tab never reaches', String(r), await here()); return false }
  const drag = async (x, y, dx, dy, o = {}) => {
    const n = o.n ?? 12, ms = o.ms ?? 16
    if (f) { const c = p.cdp ??= await p.context().newCDPSession(p); const t = (type, X, Y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] }); await t('touchStart', x, y); if (o.hold) await s(o.hold); for (let i = 1; i <= n; i++) { await t('touchMove', x + dx * i / n, y + dy * i / n); await s(ms) } if (o.rest) await s(o.rest); await t('touchEnd') }
    else { await p.mouse.move(x, y); await p.mouse.down(); if (o.hold) await s(o.hold); for (let i = 1; i <= n; i++) { await p.mouse.move(x + dx * i / n, y + dy * i / n); await s(ms) } if (o.rest) await s(o.rest); await p.mouse.up() }
  }
  const shot = (n) => p.screenshot({ path: process.env.OUT + '/' + n + '.png' })
  const wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  return { s, heard, here, B, hit, K, to, drag, shot, wide, J }
}
