module.exports = async ({ open }) => {
  const C = [['glass-date-picker-time','10'],['glass-date-picker-time','10162026'],['glass-date-picker-time',''],['glass-date-picker-time','101820261030AM'],['glass-date-picker-time','100120261030AM'],['glass-time-picker-form','10'],['glass-time-picker-form',''],['glass-input-basic','x'],['glass-input-basic',''],['glass-phone-input-form','12']]
  let id0, p
  for (const [id, keys] of C) {
    try {
      p = await open(id, { height: 900, nogl: true }); const f = p.locator('input[data-type], form input:not([type=hidden]), input').first()
      await f.click(); if (keys) await p.keyboard.type(keys, { delay: 40 })
      const out = await p.evaluate(async () => {
        const b = document.querySelector('form button[type=submit]') ?? [...document.querySelectorAll('button')].at(-1); const seen = []; let t0 = performance.now()
        const run = async (n) => { t0 = performance.now(); b.click(); let last; while (performance.now() - t0 < 2600) { const s = [...document.querySelectorAll('[aria-hidden].pointer-events-none.grid > *')].filter((e) => getComputedStyle(e).visibility === 'visible').map((e) => e.textContent).join(' + '); if (s !== last) seen.push([n, Math.round(performance.now() - t0), last = s]); await new Promise(requestAnimationFrame) } }
        await run(1); await run(2); return JSON.stringify(seen)
      })
      console.log(id, JSON.stringify(keys), out)
    } catch (e) { console.log(id, 'ERR', String(e).slice(0, 120)) }
  }
}
