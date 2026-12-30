// ONLY=dock,control  PIC=1
module.exports = async ({ open, ok, settle }) => {
  const all = (process.env.ONLY || 'dock,control,confetti,onboarding,scatter,gauge,theme,themeword,themeone,download,country,clock,signin,keyboard,duration').split(',')
  for (const s of all) for (const width of [390, 1000]) {
    const p = await open(`lay/L${s}`, { nogl: true, width, height: 900 }); await settle(p, 500)
    const r = await p.evaluate(() => [...document.querySelectorAll('[data-l]')].map((l) => { const n = l.dataset.l, all = [...l.querySelectorAll(`[id="${n}-x"]`)], x = all[0]; if (!x) return n + ' no id'
      const b = x.getBoundingClientRect(), t = l.querySelector('[data-t]')?.getBoundingClientRect(), box = l.lastElementChild; return `${n}: ${Math.round(b.width)}x${Math.round(b.height)}${t ? ' text ' + Math.round(t.width) : ''}${box.scrollWidth > box.clientWidth + 1 ? ' OVER ' + (box.scrollWidth - box.clientWidth) : ''}${b.right > innerWidth ? ' OUT ' + Math.round(b.right - innerWidth) : ''}` }).join(' | '))
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    console.log(`${s} ${width} page+${over} :: ${r}`)
    if (process.env.PIC) await p.screenshot({ path: `${__dirname}/${s}-${width}.png`, fullPage: true })
    await p.done()
  }
  for (const s of all) { const p = await open(`lay/H${s}`, { nogl: true, width: 700, height: 700 }); await p.click('#show'); await settle(p, 900); const m = () => p.evaluate(() => { const e = document.querySelector('#x') ?? document.querySelector('#box'); return [...e.querySelectorAll('*')].map((x) => { const b = x.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height), Math.round(b.x), Math.round(b.y)].join() }).join(' ') }); const a = await m(); await p.evaluate(() => window.mount(false)); await settle(p, 100); await p.evaluate(() => { window.mount(true) }); await settle(p, 100)
    // the same shown from the start: show before anything has been measured is not possible; compare after a hide and show
    await p.click('#show'); await settle(p, 900); const b = await m(); ok(`${s}: hidden first, shown: the same`, a === b && a.length > 10); const size = await p.evaluate(() => { const b = document.querySelector('#x').getBoundingClientRect(); return b.width + 'x' + b.height }); console.log('   ', s, size); await p.done() }
}
