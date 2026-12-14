process.env.BARS = '1'
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs')
const get = (p) => p.evaluate(() => { const b = [...document.querySelectorAll('[data-glass-scroll-bar][data-visible]')].at(-1); if (!b) return null; const e = b.previousElementSibling, r = (x) => { const q = x.getBoundingClientRect(); return [q.left, q.top, q.width, q.height].map(Math.round) }; return { bar: r(b), thumb: r(b.firstElementChild), box: r(e), top: Math.round(e.scrollTop), max: e.scrollHeight - e.clientHeight } })
L.run('main', async ({ open, ok }) => {
  for (const [d, o] of [['glass-sheet-sides', { width: 700, height: 480, nogl: true }], ['glass-phone-input-basic', { width: 560, height: 560, dir: 'rtl', nogl: true }]]) { const p = await open(d, o)
    await p.locator('[data-stage] button').first().click(); await p.waitForTimeout(1500)
    const c = await p.evaluate(() => { const e = [...document.querySelectorAll('[data-glass-scroll-bar]')].map((b) => b.previousElementSibling).find((e) => e && e.scrollHeight > e.clientHeight + 1 && e.getBoundingClientRect().height); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] })
    await p.mouse.move(...c); await p.mouse.wheel(0, 30); await p.waitForTimeout(700); const a = await get(p); console.log(d, JSON.stringify(a))
    ok(d + ' side', o.dir ? Math.abs(a.bar[0] - a.box[0]) <= 1 : Math.abs(a.bar[0] + 14 - a.box[0] - a.box[2]) <= 1)
    const x = a.thumb[0] + 7, y = a.thumb[1] + a.thumb[3] / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 60, { steps: 5 }); const b = await get(p); await p.mouse.up(); await p.waitForTimeout(600); const e = await get(p)
    ok(d + ' drags', b.top > a.top + 20 || b.top === b.max, `${a.top} ${b.top}/${b.max}`); ok(d + ' box still', e && a.box.join() === e.box.join(), JSON.stringify(e?.box))
    await p.mouse.click(x, a.bar[1] + 12); await p.waitForTimeout(300); const f = await get(p); ok(d + ' press on the track', f && f.top < b.top, `${f?.top}`); await p.context().close() }
})
