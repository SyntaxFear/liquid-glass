module.exports = async ({ open, ok, settle }) => {
  for (const d of require('./demos.json').filter((d) => new RegExp(process.env.ONLY || '.').test(d))) for (const k of (process.env.K || 'D,S').split(',')) {
    const p = await open(`demos/${k}_${d}`, { nogl: true, width: 390, height: 780, touch: true, wait: 700 })
    const r = await p.evaluate(() => { const e = document.querySelector('[data-part]'), b = e.getBoundingClientRect(), out = [...e.querySelectorAll('*')].filter((x) => { const r = x.getBoundingClientRect(), s = getComputedStyle(x); if (!r.width || r.width < 3 || s.opacity === '0' || s.visibility === 'hidden' || x.closest('[aria-hidden],svg,canvas,.sr-only')) return false; let a = x.parentElement, clip = false; while (a && a !== e) { if (getComputedStyle(a).overflowX !== 'visible') clip = true; a = a.parentElement } return !clip && r.right > b.right + 14 }).map((x) => x.tagName + ' ' + (x.innerText || '').slice(0, 30) + ' ' + Math.round(x.getBoundingClientRect().right - b.right)); return { page: document.documentElement.scrollWidth - innerWidth, w: b.width, h: b.height | 0, out: out.slice(0, 5) } })
    ok(`${k} ${d}`, r.page <= 0 && !r.out.length, JSON.stringify(r)); if (process.env.PIC && process.env.PIC.split(',').some((x) => d.includes(x))) await p.screenshot({ path: `${__dirname}/d-${k}-${d}.png` }); await p.done()
  }
}
