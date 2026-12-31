module.exports = async ({ open, ok, settle }) => {
  const J = JSON.stringify
  for (const o of [{ nogl: true }, { theme: 'dark', wait: 2500 }]) {
    const p = await open('a/Batt', o)
    const r = await p.evaluate(() => [...document.querySelectorAll('[role=meter]')].map((m) => { const s = [...m.children].map((c) => { const r = c.getBoundingClientRect(); return [c.textContent.slice(0, 20), Math.round(r.x), Math.round(r.y), Math.round(r.width * 10) / 10] }); return [m.getAttribute('aria-label') ?? document.getElementById(m.getAttribute('aria-labelledby'))?.textContent, m.getAttribute('aria-valuetext'), m.getAttribute('aria-valuenow'), m.getAttribute('aria-valuemax'), s, m.querySelector('[data-battery-charge]') && getComputedStyle(m.querySelector('[data-battery-charge]')).fill, !!m.querySelector('canvas')] }))
    for (const x of r) console.log(J(x))
    console.log(await p.locator('[role=meter]').nth(1).ariaSnapshot())
    for (const v of [{ value: 20 }, { value: 21 }, { value: 5, charging: true, chargingLabel: 'Am Netz' }, { value: 5, low: 0 }, { value: 64, showValue: false }, { value: 64, locale: 'de', format: { style: 'percent', minimumFractionDigits: 1 } }, { value: 3, max: 8, format: { style: 'unit', unit: 'hour' } }]) { await p.evaluate((v) => window.use(v), v); await settle(p, 900); console.log(J(v), J(await p.evaluate(() => { const m = document.getElementById('mine'); return [m.getAttribute('aria-valuetext'), m.innerText.replace(/\s+/g, ' ')] }))) }
    ok('ran', true); await p.done()
  }
}
