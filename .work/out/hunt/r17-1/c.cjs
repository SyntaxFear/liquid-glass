const { finger } = require('./touch.cjs')
module.exports = async ({ open }) => {
  for (const [rest, gap] of [[0, 300], [0, 900], [0, 1600], [0, 3500], [200, 600], [200, 1600]]) {
    const p = await open('Reel', { at: 'pagefree', nogl: true, touch: true, width: 390, height: 844, wait: 2500 }), f = await finger(p)
    const read = () => p.evaluate(() => [...document.querySelectorAll('[data-reel]')].map((e) => e.dataset.reel.slice(0, 2) + ':' + (e.querySelector('input')?.value ?? e.getAttribute('aria-valuetext') ?? '')).join(' ') + ' last ' + window.last)
    const log = [await read()]
    for (const r of ['month', 'hour', 'day']) { const [x, y] = await f.mid(p.locator(`[data-reel=${r}]`)); await f.drag(x, y, 0, -70, { rest }); for (const w of [gap]) { await p.waitForTimeout(w); log.push(r + ' ' + await read()) } }
    await p.waitForTimeout(3000); log.push('end ' + await read()); console.log(`held ${rest} ms, ${gap} ms between\n   ` + log.join('\n   ')); await p.context().close()
  }
}
