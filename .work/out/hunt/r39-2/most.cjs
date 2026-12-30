module.exports = async ({ open, ok }) => {
  for (const width of [1000, 390, 360]) for (const s of ['Page', 'Small', 'Mid', 'Row', 'Cell', 'Col', 'Plain', 'Full', 'In']) {
    const p = await open('most/' + s, { nogl: true, touch: width < 500, width, height: 700, wait: 250 })
    const r = await p.evaluate(() => { const c = document.querySelector('[data-c]') ?? document.querySelector('[data-onboarding-step]').closest('.not-prose'); const b = c.getBoundingClientRect(), q = c.parentElement, s = getComputedStyle(q), w = q.getBoundingClientRect(); return { card: b.width, place: w.width - parseFloat(s.paddingLeft) * 2, wider: document.documentElement.scrollWidth - document.documentElement.clientWidth, x: b.x } })
    ok(`${width} ${s}: no wider than its place`, r.card <= r.place + 1 && r.wider <= 0, JSON.stringify(r)); await p.done()
  }
}
