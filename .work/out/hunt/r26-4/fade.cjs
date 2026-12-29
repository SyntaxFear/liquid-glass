// The last tab is closed in a row that scrolls: the one before it is the last now, and whole, with its cross.
module.exports = async ({ open, ok, settle }) => {
  { // A quiet last one goes: the seen one is another.
    const p = await open('fade/Tabs', { nogl: true, width: 1000 }); await p.locator('[role=tab]').nth(8).click(); await p.evaluate(() => { document.querySelector('[role=tablist]').scrollLeft = 9999 }); await settle(p, 700); await p.locator('[data-sortable-row]').nth(10).hover(); await p.locator('[data-sortable-row]').nth(10).locator('button').click(); await settle(p, 1200)
    const m = await p.evaluate(() => { const l = document.querySelector('[role=tablist]'); return [Math.round(l.scrollWidth - l.clientWidth - l.scrollLeft), +/calc\(100% - ([\d.]+)px\)/.exec(l.style.maskImage)?.[1]] }); ok('a quiet last one closed: nothing faded at the end', m[0] > 1 || m[1] <= 2, m.join()); await p.done() }
  for (const s of ['Tabs', 'Yours']) for (const o of [{ width: 1000 }, { width: 390, touch: true }, { width: 390, touch: true, dir: 'rtl' }, { width: 390, touch: true, reduced: true }]) {
    const p = await open('fade/' + s, { nogl: true, ...o }), b = p.locator('[data-sortable-row]').filter({ has: p.locator('[aria-selected=true]') }).locator('button')
    const end = () => p.evaluate(() => { const l = document.querySelector('[role=tablist]'), m = l.style.maskImage, rtl = document.dir === 'rtl', px = rtl ? /transparent, (?:rgb\(0, 0, 0\)|#000) ([\d.]+)px/.exec(m) : /calc\(100% - ([\d.]+)px\)/.exec(m); return [Math.round(l.scrollWidth - l.clientWidth - Math.abs(l.scrollLeft)), px ? +px[1] : 0] })
    for (let i = 0; i < 2; i++) { o.touch ? await b.tap() : await b.click(); await settle(p, 1200) } if (!o.touch) { await p.mouse.move(400, 600); await settle(p, 600) }
    const [more, faded] = await end(); ok(`${s} ${o.width} ${o.dir ?? ''}${o.reduced ? 'reduced' : ''}: at its end, nothing faded there`, more > 1 || faded <= 2, `more ${more}, faded ${faded}`); await p.done()
  }
}
