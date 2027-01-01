const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('recipes/App', { nogl: true, width: 1000, height: 760, theme: 'dark' }); await pic(p, 'n1')
  const info = () => p.evaluate(() => [...document.querySelectorAll('nav *')].filter((e) => { const r = e.getBoundingClientRect(), b = getComputedStyle(e).backgroundColor; return r.width > 40 && r.width < 140 && b !== 'rgba(0, 0, 0, 0)' }).map((e) => [e.className.toString().slice(0, 160), getComputedStyle(e).backgroundColor, getComputedStyle(e).opacity]))
  console.log(JSON.stringify(await info())); const q = await open('recipes/App', { nogl: true, width: 1000, height: 760 }); await q.evaluate(() => document.documentElement.dataset.theme = 'dark'); await settle(q, 900); await pic(q, 'n2'); await q.done(); await p.done()
}
