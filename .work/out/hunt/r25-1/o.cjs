const { look } = require('./h.cjs'); const K = process.env.K, LG = (process.env.LG ?? 'de,ar').split(',')
module.exports = async ({ open, ok }) => {
  let i = 0
  for (const lang of LG) for (const width of [1100, 390]) {
    const gl = !!process.env.GL && width === 390 && lang === LG[0], o = { nogl: !gl, theme: lang === 'de' ? 'dark' : 'light', lang: lang + '&kinds=' + K, dir: lang === 'ar' ? 'rtl' : 'ltr', width, height: 780, touch: width === 390 }
    const p = await open('o/Over', o)
    for (const k of K.split(',')) {
      for (const w of ['dialog', 'sheet']) {
        await p.getByRole('button', { name: `${w} ${k}`, exact: true }).click(); await p.waitForTimeout(gl ? 2500 : 1300)
        const f = (await look(p)).filter((x) => !/OUT \[\]/.test(x)); if (f.length) console.log(`${lang} ${width} ${w} ${k}:`, f.join(' | '))
        const fit = await p.evaluate(() => { const d = document.querySelector('[role=dialog]'), r = d.getBoundingClientRect(), inn = d.querySelector('[data-in]').getBoundingClientRect(); return { pane: [r.left, r.top, r.right, r.bottom].map(Math.round), inn: [inn.left, inn.right].map(Math.round), sw: [...d.querySelectorAll('*')].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 1).map((e) => `${e.scrollWidth}>${e.clientWidth} ${e.className.toString().slice(0, 50)}`), focus: document.activeElement?.outerHTML.slice(0, 80) } })
        if (fit.sw.length || fit.pane[0] < 0 || fit.pane[2] > width || fit.pane[1] < 0) console.log(`${lang} ${width} ${w} ${k}`, JSON.stringify(fit))
        await p.screenshot({ path: `${__dirname}/o-${lang}-${width}-${w}-${k}.png` })
        await p.keyboard.press('Escape'); await p.waitForTimeout(gl ? 1500 : 800)
        if (await p.locator('[role=dialog]').count()) { await p.keyboard.press('Escape'); await p.waitForTimeout(800) }
        ok(`${lang} ${width} ${w} ${k} shut by Escape`, !(await p.locator('[role=dialog]').count()))
      }
      await p.getByRole('radio', { name: 'Later' }).nth(K.split(',').indexOf(k)).click(); await p.waitForTimeout(600)
    }
    const f = await look(p); if (f.length) console.log(`${lang} ${width} tabs:`, f.join(' | ')); await p.screenshot({ path: `${__dirname}/o-${lang}-${width}-tab.png`, fullPage: true }); await p.done()
    const c = await open('o/Corner', { ...o, lang: lang + '&kinds=' + K.split(',')[0], nogl: true }); const g = await look(c); if (g.length) console.log(`${lang} ${width} corner:`, g.join(' | ')); await c.done()
  }
}
