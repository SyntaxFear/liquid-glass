// How long a wheel turns on after one key, when the page has LOAD ms of work of its own in each frame (as real glass has). Plain page, so nothing else is slow.
module.exports = async ({ open, ok }) => {
  for (const [name, sel, max] of [['Duration', '[data-wheel]', 1500], ['Wheel', '[data-wheel]', 1500], ['DateReel', '[data-reel]', 1500]].filter(([n]) => !process.env.ONLY || n === process.env.ONLY)) for (const load of [0, 10, 40]) {
    const p = await open(`r/${name}`, { nogl: true, width: 700, height: 600, timeout: 8000 }); await p.waitForTimeout(3500)
    await p.locator(sel).first().evaluate((e) => { const t = e.matches('[tabindex]') ? e : e.querySelector('[tabindex],[role=spinbutton],[contenteditable]') ?? e; t.focus(); if (document.activeElement === document.body) console.log('no focus') })
    await p.evaluate(({ sel, load }) => { const w = document.querySelector(sel); let was = '', at = 0; window.r = { frames: 0, took: null }; const look = () => [...w.querySelectorAll('span')].map((s) => s.style.transform).join()
      const busy = () => { const t = performance.now(); while (performance.now() - t < load); if (at) { window.r.frames++; const s = look(); if (s !== was) { was = s; window.r.took = Math.round(performance.now() - at) } } requestAnimationFrame(busy) }; was = look(); requestAnimationFrame(busy); window.addEventListener('keydown', () => { at = performance.now() }, true) }, { sel, load })
    await p.keyboard.press('ArrowDown'); await p.waitForTimeout(6000)
    const r = await p.evaluate(() => window.r); console.log(`${name} load ${load}: turned for ${r.took} ms, ${r.frames} frames in 6 s`); ok(`${name}, ${load} ms a frame: it has landed in ${max} ms`, r.took !== null && r.took < max, String(r.took)); await p.context().close()
  }
}
