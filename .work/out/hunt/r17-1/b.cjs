const { finger } = require('./touch.cjs')
module.exports = async ({ open }) => {
  for (const at of ['page', 'pagefree', 'sheet', 'sheetfree', 'dialog']) {
    const p = await open('Reel', { at, nogl: true, touch: true, width: 390, height: 844, wait: 1500 }), f = await finger(p)
    if (/sheet|dialog/.test(at)) { await f.tap(p.getByText('Open')); await p.waitForTimeout(2000) }
    const log = []
    for (const r of ['month', 'hour', 'day', 'minute', 'month', 'year']) for (const dy of [-70]) { const [x, y, b] = await f.mid(p.locator(`[data-reel=${r}]`)); const under = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e.closest('[data-reel]')?.dataset.reel ?? e.tagName + '.' + e.className.toString().slice(0, 30) }, [x, y]); await f.drag(x, y, 0, dy); await p.waitForTimeout(1600); log.push(`${r}(${Math.round(x)},${Math.round(y)} ${under}) ${await p.evaluate(() => window.last)}`) }
    console.log(at, '\n   ' + log.join('\n   ')); await p.context().close()
  }
}
