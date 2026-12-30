module.exports = async ({ open, ok, settle }) => { let base
  for (const s of [1, 0.6]) { const p = await open('bars/S', { nogl: true, width: 800, height: 500 }); await p.evaluate((s) => (document.getElementById('box').style.scale = s), s); await settle(p, 400)
    // The bar of "Print": found by its fill in the drawing.
    const b = await p.evaluate(() => [...document.querySelectorAll('#box svg [data-mark], #box svg rect, #box svg path')].map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height, e.dataset.mark] }).filter((r) => /bar/.test(r[4] ?? '') && r[2] > 5)[0])
    const day = b[2] / 6, y = b[1] + b[3] / 2, x = b[0] + b[2] / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 5 * day, y, { steps: 10 }); await settle(p, 200); await p.mouse.up(); await settle(p, 500)
    const t = await p.evaluate(() => window.tasks[0].start); ok(`drawn at ${s}: pulled by five days`, t === '2026-12-10', `${t} ${JSON.stringify(b)}`); await p.done() } }
