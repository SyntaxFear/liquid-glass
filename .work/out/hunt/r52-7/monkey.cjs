// Presses anything seen, 60 times, with a fixed row of chances; nothing may throw, widen the page or stay over it.
const D = '/home/user/liquid-glass/.work/out/hunt/r52-7', S = process.env.S
module.exports = async (x) => {
  const { open, ok, settle } = x
  for (const seed of [3, 11]) {
    const p = await open(S + '/App', { nogl: true, ...(seed === 3 ? { width: 1100, height: 800 } : { width: 390, height: 780, touch: true }) }); let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647
    let wide = 0
    for (let i = 0; i < 60; i++) {
      const pt = await p.evaluate((q) => { const all = [...document.querySelectorAll('button,[role=radio],[role=menuitem],[role=option],[role=tab],[role=switch],input')].filter((e) => { const b = e.getBoundingClientRect(); if (b.width < 8 || b.top < 0 || b.bottom > innerHeight) return false; const t = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); return t && (e.contains(t) || t.contains(e)) }); const e = all[Math.floor(q * all.length)]; if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, (e.getAttribute('aria-label') || e.textContent || '').slice(0, 24)] }, rnd())
      if (!pt) { await p.keyboard.press('Escape'); await settle(p, 300); continue }
      if (seed === 3) await p.mouse.click(pt[0], pt[1]); else await p.touchscreen.tap(pt[0], pt[1])
      if (rnd() < 0.25) await p.keyboard.press(['Escape', 'Enter', 'ArrowRight', 'Tab'][Math.floor(rnd() * 4)])
      await settle(p, 40 + rnd() * 380); wide = Math.max(wide, await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth))
    }
    await settle(p, 2500); for (let i = 0; i < 3; i++) { await p.keyboard.press('Escape'); await settle(p, 600) }
    const s = await p.evaluate(() => ({ open: [...document.querySelectorAll('[role=dialog],[role=menu],[role=listbox]')].filter((e) => e.checkVisibility()).map((e) => e.getAttribute('aria-label') || e.textContent.slice(0, 30)), over: getComputedStyle(document.documentElement).overflow + '/' + getComputedStyle(document.body).overflow, pe: getComputedStyle(document.body).pointerEvents, inert: document.querySelectorAll('#root > [inert]').length }))
    console.log(S, seed, 'wider', wide, JSON.stringify(s)); ok('not wider', wide <= 0, wide); await p.screenshot({ path: `${D}/monkey-${S}-${seed}.png` }); await p.done()
  }
}
