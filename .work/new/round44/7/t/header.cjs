module.exports = async ({ go, ok, settle }) => {
  const st = (p) => p.evaluate(() => { const h = document.querySelector('header'), bar = h.firstElementChild, b = bar.getBoundingClientRect(), n = h.querySelector('h1,h2,h3').getBoundingClientRect(); return { small: h.hasAttribute('data-small'), pane: !!bar.querySelector('[class*="inset-0"]'), top: Math.round(b.top), n: Math.round(n.top + n.height / 2), end: Math.round(b.bottom), gone: h.querySelectorAll('[data-gone]').length, y: Math.round(scrollY), name: +getComputedStyle(bar.querySelector('[inert]')).opacity } })
  const right = (s) => s.small === s.n < s.end && s.pane === s.small && s.name === +s.small && s.top >= 0
  for (const [rate, reduced, touch] of [[4, false, false], [6, false, true], [4, true, false]]) {
    const p = await go('Header', { rate, reduced, width: touch ? 390 : 1000, touch }); const at = async (y) => { await p.evaluate((y) => scrollTo(0, y), y); }
    const who = `${rate}x${reduced ? ' reduced' : ''}${touch ? ' phone' : ''}`
    for (const list of [[500], [500, 0], [500, 0, 500], [30, 500, 20, 700, 0], [0, 35, 45, 55, 40]]) { for (const y of list) { await at(y); await settle(p, 70) } await settle(p, 700); const s = await st(p); ok(`${who}: after ${list}`, right(s), JSON.stringify(s)) }
    await at(600); await settle(p, 600); await p.evaluate(() => { window.title('Svaneti in the spring, when the snow goes and the rivers are full'); window.kids(true) }); await settle(p, 700); let s = await st(p); ok(`${who}: title and chips come later, below`, right(s) && s.gone >= 2, JSON.stringify(s))
    await p.evaluate(() => window.wait()); await settle(p, 300); await p.evaluate(() => window.come()); await settle(p, 700); s = await st(p); ok(`${who}: Suspense`, right(s), JSON.stringify(s))
    await at(600); await settle(p, 300); await p.evaluate(() => window.rows(2)); await settle(p, 700); s = await st(p); ok(`${who}: the page got short`, right(s), JSON.stringify(s)); await p.evaluate(() => window.rows(30)); await settle(p, 300)
    await at(600); await settle(p, 100); await p.setViewportSize({ width: 500, height: 600 }); await settle(p, 700); s = await st(p); ok(`${who}: another width`, right(s), JSON.stringify(s))
    await at(600); await settle(p, 300); await p.getByRole('button', { name: 'Autumn' }).focus(); await settle(p, 600); const f = await p.evaluate(() => { const b = document.activeElement.getBoundingClientRect(), t = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return [Math.round(b.top), document.activeElement.contains(t)] }); ok(`${who}: a chip that has gone comes back with the focus`, f[1] && f[0] > 56, f); await p.done()
  }
}
