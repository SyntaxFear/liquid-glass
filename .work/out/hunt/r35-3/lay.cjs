process.env.DIR = __dirname
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
const want = process.argv.slice(2)
lib.run('main', ['comps'], async ({ open, ok, settle }) => {
  for (const c of want) for (const width of [390, 1000]) {
    const p = await open(`comps/Lay&c=${c}`, { nogl: true, width, height: 900 })
    await p.evaluate(() => window.show()); await settle(p, 700)
    const r = await p.evaluate(() => [...document.querySelectorAll('[data-l]')].map((s) => { const own = [...s.querySelectorAll('[id],[class]')].filter((e) => /group|glass|flex|relative/.test(e.className)); const all = [...s.querySelectorAll('*')].map((e) => e.getBoundingClientRect()).filter((b) => b.width && b.height); return [s.dataset.l, 'h' + Math.round(s.offsetHeight), 'sw' + s.scrollWidth, 'right' + Math.round(Math.max(...all.map((b) => b.right)))].join(' ') }).join(' | ') + ' PAGE ' + document.documentElement.scrollWidth)
    console.log(c, width, r)
    await p.screenshot({ path: `${__dirname}/${c}-${width}.png`, fullPage: true })
    await p.done()
  }
})
