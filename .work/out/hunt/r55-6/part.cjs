const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async ({ open, settle, ok }) => {
  for (const dir of ['ltr', 'rtl']) for (const width of [900, 390]) for (const how of ['press', 'arrow', 'app']) {
    const T = width < 500, p = await open('part/Row', { nogl: true, width, dir, touch: T, height: 300 })
    // the first tab that is cut by the end of the row
    const cut = await p.evaluate(() => { const b = document.querySelector('[role=tablist]').getBoundingClientRect(), rtl = document.documentElement.dir === 'rtl'; const all = [...document.querySelectorAll('[data-sortable-row]')]; const i = all.findIndex((e) => { const r = e.getBoundingClientRect(); return rtl ? r.left < b.left - 2 : r.right > b.right + 2 }); const r = all[i].getBoundingClientRect(); return { i, n: all[i].textContent, x: rtl ? Math.min(r.right, b.right) - 8 : r.left + 8, y: r.top + r.height / 2, part: Math.round(rtl ? r.right - b.left : b.right - r.left) } })
    if (how === 'press') await (T ? p.touchscreen.tap(cut.x, cut.y) : p.mouse.click(cut.x, cut.y))
    else if (how === 'arrow') { await p.getByRole('tab').first().focus(); for (let i = 0; i < cut.i; i++) { await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'); await settle(p, 120) } }
    else await p.getByText('go ' + cut.n).click()
    await settle(p, 1100)
    const s = await p.evaluate(() => { const t = document.querySelector('[role=tab][aria-selected=true]'), r = t.closest('[data-sortable-row]').getBoundingClientRect(), b = document.querySelector('[role=tablist]').getBoundingClientRect(); return { n: t.textContent, out: Math.round(Math.max(b.left - r.left, r.right - b.right)), w: Math.round(r.width) } })
    ok(`${dir} ${width} ${how}: ${cut.n} (${cut.part} px seen) is all in sight once chosen`, s.n === cut.n && s.out <= 1, `${s.n}: ${s.out} of ${s.w} px out`)
    if (dir === 'ltr') await p.screenshot({ path: `${D}/part-${process.env.FIX ? 'fixed' : 'now'}-${width}-${how}.png`, clip: { x: 0, y: 0, width, height: 70 } })
    await p.done()
  }
}
