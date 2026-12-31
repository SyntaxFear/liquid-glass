module.exports = async ({ open, ok, settle }) => {
  const bar = (p, i) => p.evaluate((i) => { const r = document.querySelectorAll('[data-mark=bar]')[i].getBoundingClientRect(); return { x: r.x, y: r.y + r.height / 2, w: r.width } }, i)
  const state = (p) => p.evaluate(() => ({ told: (window.told ?? []).length, last: window.told?.at(-1)?.[1], cur: getComputedStyle(document.querySelector('[data-drawer-no-drag]')).cursor, live: document.querySelector('[aria-live]').textContent }))
  for (const rate of [1, 4, 6]) for (const [steps, gap] of [[3, 0], [6, 10], [8, 16]]) {
    const p = await open('g1/Now', { nogl: true }); const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate })
    const b = await bar(p, 1), all = []; const x = b.x + b.w / 3, m = (type, X, buttons) => all.push(cdp.send('Input.dispatchMouseEvent', { type, x: X, y: b.y, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1, pointerType: 'mouse' }))
    m('mouseMoved', x, 0); await settle(p, 300); m('mousePressed', x, 1); await settle(p, 40)
    for (let i = 1; i <= steps; i++) { m('mouseMoved', x + (100 * i) / steps, 1); if (gap) await settle(p, gap) }
    m('mouseReleased', x + 100, 0); await Promise.all(all); await settle(p, 900)
    const a = await bar(p, 1), s = await state(p)
    ok(`rate ${rate}, ${steps} moves each ${gap} ms`, s.told === 1 && s.last === 'walls 2026-10-22..2026-10-26' && s.cur !== 'grabbing' , JSON.stringify({ moved: Math.round(a.x - b.x), ...s }))
    await p.done()
  }
}
