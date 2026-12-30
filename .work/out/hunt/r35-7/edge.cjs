// Every pressable thing at its edges, its corners and in the gaps, by mouse and by finger.
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.ONLY || 'dock,control,confetti,onboarding,theme,themeword,themeone,download,country,signin,keyboard').split(',')) for (const touch of [false, true]) {
    const p = await open('edge/E_' + s, { nogl: !process.env.GL, touch, width: touch ? 390 : 900, height: 800 })
    await p.evaluate(() => { window.S = 'button,a,input:not([aria-hidden=true]),[role=switch],[role=option],[role=tab]'; window.hits = []; for (const t of ['click']) document.addEventListener(t, (e) => { hits.push((e.target.closest(S)?.getAttribute('data-n') ?? '-')) ; if (e.target.closest('a')) e.preventDefault() }, true) })
    const n = await p.evaluate(() => { const l = [...document.querySelectorAll('main ' + S.replaceAll(',', ',main '))].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 4 && b.height > 4 }); l.forEach((e, i) => e.setAttribute('data-n', i)); return l.length })
    const bad = []
    for (let i = 0; i < n; i++) for (const [name, fx, fy] of [['mid', .5, .5], ['left', 0, .5], ['right', 1, .5], ['top', .5, 0], ['bottom', .5, 1], ['tl', -1, -1], ['tr', 1.1, -1], ['bl', -1, 1.1], ['br', 1.1, 1.1]]) {
      await p.mouse.move(2, 2); if (s === 'dock') await settle(p, 350)
      const at = await p.evaluate(([i, fx, fy]) => { const e = document.querySelector(`[data-n="${i}"]`); if (!e) return null; const b = e.getBoundingClientRect(); const r = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, b.width / 2, b.height / 2), c = r * 0.293 + 1.5; const x = fx === -1 ? b.left + c : fx === 1.1 ? b.right - c : b.left + 1 + fx * (b.width - 2), y = fy === -1 ? b.top + c : fy === 1.1 ? b.bottom - c : b.top + 1 + fy * (b.height - 2); return { x, y, off: e.matches(':disabled,[aria-disabled=true]'), name: (e.getAttribute('aria-label') ?? e.textContent).slice(0, 16) } }, [i, fx, fy])
      if (!at || at.off) continue
      await p.evaluate(() => { hits.length = 0 }); if (touch) await p.touchscreen.tap(at.x, at.y); else { await p.mouse.move(at.x, at.y); await p.mouse.down(); await p.mouse.up() } await settle(p, 60)
      const h = await p.evaluate(() => hits.slice()); if (h.length !== 1 || h[0] !== String(i)) bad.push(`${at.name}#${i} ${name}: ${h.join('+') || 'nobody'}`)
    }
    ok(`${s} ${touch ? 'finger' : 'mouse'}: ${n} things, nine places each, the right one hears it once`, !bad.length, bad.slice(0, 14).join(' ; '))
    await p.done()
  }
}
