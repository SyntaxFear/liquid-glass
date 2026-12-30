const fs = require('fs')
module.exports = async ({ open }) => {
  const widths = (process.env.WI ?? '390,1000').split(',').map(Number), t0 = Date.now(), out = {}
  for (const w of widths) {
    const p = await open('cls/One', { nogl: true, width: w, height: 800, quiet: true })
    const C = process.env.CL ? process.env.CL.split('|') : await p.evaluate(() => CLASSES), PL = (process.env.PL ?? 'block').split(',')
    for (const place of PL) for (const c of C) {
      await p.evaluate(([c, place]) => put({ c, place }), [c, place]); await p.waitForTimeout(60)
      out[`${w}|${place}|${c}`] = await p.evaluate(() => {
        const o = {}; const seen = (el, host) => { const s = getComputedStyle(el), r = el.getBoundingClientRect(), h = host.getBoundingClientRect(); return { x: Math.round(r.left - h.left), w: Math.round(r.width), y: Math.round(r.top - h.top), h: Math.round(r.height), d: s.display, p: s.position, r: Math.round(r.right), vis: el.getClientRects().length > 0 } }
        for (const box of document.querySelectorAll('[data-k]')) {
          const ref = document.querySelector(`[data-r="${box.dataset.k}"] [data-ref]`), rb = ref.closest('[data-r]')
          // the part stands where the ref stands
          const path = []; let n = ref; while (n !== rb) { path.unshift([...n.parentElement.children].filter((x) => !['STYLE'].includes(x.tagName)).indexOf(n)); n = n.parentElement }
          let el = box; const kids = (e) => [...e.children].filter((x) => x.tagName !== 'STYLE'); for (const i of path) el = kids(el)[i] ?? el
          o[box.dataset.k] = { kind: box.dataset.kind, a: seen(el, box), b: seen(ref, rb), sw: box.scrollWidth }
        }
        return o
      })
      if (Date.now() - t0 > 95000) { console.log('stopped at', w, place, c); fs.writeFileSync(__dirname + `/cls-${process.env.N ?? 'a'}.json`, JSON.stringify(out)); await p.done(); return }
    }
    console.log(w, 'errs', p.errs.slice(0, 3)); await p.done()
  }
  fs.writeFileSync(__dirname + `/cls-${process.env.N ?? 'a'}.json`, JSON.stringify(out)); console.log('ms', Date.now() - t0)
}
