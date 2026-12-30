module.exports = async ({ open, ok, settle }) => {
  let p = await open('ed2/E_dock', { nogl: true, touch: true, width: 390, height: 800 })
  console.log(await p.evaluate(() => { const b = [...document.querySelectorAll('button')].at(-1).getBoundingClientRect(); const row = document.querySelector('[data-glass-host] > div'); return JSON.stringify({ b, vw: innerWidth, sw: row.scrollWidth, cw: row.clientWidth, at: [1, 5, 10, 15].map((d) => { const e = document.elementFromPoint(b.right - d, b.top + 24); return e.tagName + '.' + String(e.className).slice(0, 40) }) }) })); await p.done()
  for (const s of ['onboarding', 'country']) for (const touch of [false, true]) { p = await open('ed2/E_' + s, { nogl: true, touch, width: touch ? 390 : 900, height: 800 }); const bad = []
    const S = s === 'country' ? 'button' : 'button,input[type=checkbox]'
    const n = await p.locator('main').locator(S).count()
    for (let i = 0; i < n; i++) for (const [name, fx, fy] of [['mid', .5, .5], ['left', 0, .5], ['right', 1, .5], ['top', .5, 0], ['bottom', .5, 1]]) {
      await p.evaluate(() => window.mount(false)); await p.evaluate(() => window.mount(true)); await settle(p, 450)
      const at = await p.evaluate(([i, S, fx, fy]) => { const e = [...document.querySelectorAll('main :is(' + S + ')')][i]; window.hits = []; window.E = e; if (!window.on) { window.on = 1; document.addEventListener('click', (ev) => hits.push(ev.target === E || E.contains(ev.target) ? 'it' : ev.target.closest('button,input,label')?.outerHTML.slice(0, 90) ?? '-'), true) } const b = e.getBoundingClientRect(); return b.width < 4 ? null : { x: b.left + 1 + fx * (b.width - 2), y: b.top + 1 + fy * (b.height - 2), name: (e.getAttribute('aria-label') ?? e.textContent).slice(0, 14), w: b.width, h: b.height } }, [i, S, fx, fy]); if (!at) continue
      if (touch) await p.touchscreen.tap(at.x, at.y); else await p.mouse.click(at.x, at.y); await settle(p, 50); const h = await p.evaluate(() => hits); if (h.join() !== 'it') bad.push(`${at.name}#${i} ${at.w}x${at.h} ${name}: ${h.join(' + ')}`) }
    ok(`${s} ${touch ? 'finger' : 'mouse'}`, !bad.length, bad.slice(0, 6).join(' ;\n ')); await p.done() }
}
