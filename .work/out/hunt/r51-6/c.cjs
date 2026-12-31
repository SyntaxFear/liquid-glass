const { shot } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const nogl of [true, false]) {
    const p = await open('c/App', { width: 1100, height: 760, wait: 2000, nogl }); await p.getByRole('button', { name: 'Coffee desk', exact: true }).click(); await settle(p, 1800)
    const read = () => p.evaluate(() => { const s = document.querySelector('[role=slider][aria-label=Price]').parentElement; return [...s.querySelectorAll('rect,path')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.height)].join() }).filter((x, i) => i < 400).join(' ') })
    const b = await p.getByRole('slider', { name: 'Beans' }).boundingBox(); await p.mouse.click(b.x + b.width * .6, b.y + b.height * .5); const c = await p.getByRole('slider', { name: 'Price' }).boundingBox(); await p.mouse.move(c.x + c.width * .5, c.y + 90, { steps: 4 })
    for (const ms of [800, 1200, 2000, 3000]) { await settle(p, ms); const a = await read(); await shot(p, `c${nogl ? 'n' : 'g'}${ms}`); console.log(nogl, ms, a.length, require('crypto').createHash('md5').update(a).digest('hex').slice(0, 8)) } await p.done()
  }
}
