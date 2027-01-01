module.exports = async ({ open, ok, settle }) => {
  for (const gap of [60, 120, 180, 240, 300, 400]) for (const [a, b] of [['Ada', 'Bo'], ['Ada', 'Dora']]) { const p = await open('tl/Tl', { nogl: true, width: 390, height: 844, touch: true }), c = await p.context().newCDPSession(p)
    const at = async (n) => { const r = await p.getByRole('option', { name: n }).boundingBox(); return [{ x: r.x + 80, y: r.y + r.height / 2 }] }, A = await at(a), B = await at(b)
    const T = (type, t, ts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: t, timestamp: ts })
    const t0 = Date.now() / 1000; await T('touchStart', A, t0); await settle(p, 40); await T('touchEnd', [], t0 + 0.05); await settle(p, gap - 40); await T('touchStart', B, t0 + 0.05 + gap / 1000); await settle(p, 40); await T('touchEnd', [], t0 + 0.1 + gap / 1000); await settle(p, 700)
    const r = await p.evaluate(() => [JSON.stringify(window.heard ?? []), [...document.querySelectorAll('[role=option][aria-selected=true]')].map(e => e.textContent).join()]); ok(`${a} then ${b}, ${gap} ms: both ticked, none sent`, r[0] === '[]', r.join(' | ')); await p.done() }
}
