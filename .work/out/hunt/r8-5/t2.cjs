// An impatient reader while it is written: a small turn of the wheel, keys, the bar, a finger; then what he reads stays. Then back at the end by hand it follows again.
module.exports = async ({ page, ok }) => {
  const phone = !!process.env.PHONE; const p = await page({ phone }); const cdp = await p.context().newCDPSession(p)
  const box = async () => p.evaluate(() => { const r = b().getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
  const finger = async (dy, steps = 8) => { const r = await box(); const x = r.x + r.w / 2; let y = r.y + r.h / 2 - dy / 2; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 0; i < steps; i++) { y += dy / steps; await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] }); await p.waitForTimeout(16) } await p.waitForTimeout(80); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  const only = process.env.WAY; const ways = phone ? { 'touch only': async () => { await finger(1) }, 'finger 60': () => finger(60), 'finger 250': () => finger(250) } : {
    'wheel 100': async () => { const r = await box(); await p.mouse.move(r.x + 200, r.y + 200); await p.mouse.wheel(0, -100) },
    'wheel 20 (trackpad)': async () => { const r = await box(); await p.mouse.move(r.x + 200, r.y + 200); for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, -4); await p.waitForTimeout(16) } },
    'wheel 900': async () => { const r = await box(); await p.mouse.move(r.x + 200, r.y + 200); for (let i = 0; i < 9; i++) { await p.mouse.wheel(0, -100); await p.waitForTimeout(20) } },
    'PageUp': async () => { await p.evaluate(() => b().focus()); await p.keyboard.press('PageUp') },
    'ArrowUp x3': async () => { await p.evaluate(() => b().focus()); for (let i = 0; i < 3; i++) { await p.keyboard.press('ArrowUp'); await p.waitForTimeout(40) } },
  }
  for (const how of (process.env.HOW ?? 'md,marked').split(',')) for (const [rate, burst] of [[1500, 90], [300, 30]]) for (const [name, go] of Object.entries(ways)) for (const queue of [false, true]) { if (only && !only.split(",").includes(name)) continue;
    if (queue && !/900|250|PageUp/.test(name)) continue
    await p.evaluate((o) => mount(o), { how }); await p.waitForTimeout(400)
    await p.evaluate(([rate, burst]) => { A.send('And then?', [], { rate, burst, text: LONG + '\n\n' + LONG }) }, [rate, burst]); await p.waitForTimeout(rate > 1000 ? 1800 : 5000)
    if (queue) { await p.evaluate(() => A.send('And another thing', [], { mute: true })); await p.waitForTimeout(500) }
    await go(); await p.waitForTimeout(900)
    const r = await p.evaluate(async () => {
      // the words at the top of the box, wherever their element went
      const words = () => { const r = b().getBoundingClientRect(); for (let y = r.top + 6; y < r.bottom - 20; y += 8) { for (const x of [60, 30, 120, 220]) { const c = document.caretRangeFromPoint(r.left + x, y); if (c?.startContainer.data?.trim() && c.startContainer.data.length > 5 && c.startContainer.parentElement.closest('[data-glass-message-body]') && !c.startContainer.parentElement.closest('[data-glass-skip]')) return c } } }
      const c = words(); if (!c) return { moved: NaN }; const all = [...document.querySelectorAll('[data-glass-message-body]')].map((e) => e.textContent).join('\n'); const el = c.startContainer.parentElement, line = c.getBoundingClientRect().top
      const body = c.startContainer.parentElement.closest('[data-glass-message-body]'); const off = (() => { const r = new Range(); r.setStart(body, 0); r.setEnd(c.startContainer, c.startOffset); return r.toString().length })()
      const at = () => { const w = document.createTreeWalker(body, NodeFilter.SHOW_TEXT); let n = off; for (let t = w.nextNode(); t; t = w.nextNode()) { if (n <= t.data.length) { const r = new Range(); r.setStart(t, n); r.setEnd(t, n); const q = r.getBoundingClientRect(); return q.top || y(t.parentElement) } n -= t.data.length } return NaN }
      const t = watch(at), g0 = gap(), n0 = b().scrollHeight; await w(1500); const r = t(); return { moved: r.max, gap0: Math.round(g0), grew: b().scrollHeight - n0, away: away() }
    })
    if (name === 'touch only') { const q = await p.evaluate(async () => { await w(400); return { gap: Math.round(gap()), away: away() } }); ok(`${how} ${rate}/s touched, still followed ::`, q.gap < 200, JSON.stringify(q)); await p.evaluate(() => { for (const r of Object.values(A.runs.current)) r.stop() }); continue }
    ok(`${how} ${rate}/s ${name}${queue ? ', a question queued under it' : ''} ::`, Math.abs(r.moved) <= 1 && r.gap0 > 2, JSON.stringify(r))
    if (!queue && /100|60|900/.test(name)) { // back by hand
      const back = phone ? async () => { for (let i = 0; i < 12; i++) await finger(-380, 5) } : async () => { for (let i = 0; i < 60; i++) { await p.mouse.wheel(0, 300); await p.waitForTimeout(16) } }
      await back(); await p.waitForTimeout(800); const q = await p.evaluate(async () => { const n0 = b().scrollHeight, a = watch(away); await w(1200); return { gap: Math.round(gap()), grew: b().scrollHeight - n0, away: a().max } })
      ok(`   and back by hand ::`, q.gap < 130 && !q.away, JSON.stringify(q))
    }
    await p.evaluate(() => { for (const r of Object.values(A.runs.current)) r.stop() }); await p.waitForTimeout(100)
  }
  ok('errors ::', !p.errors.length, p.errors.slice(0, 4).join(' / '))
}
