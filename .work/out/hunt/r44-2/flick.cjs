const { slow } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Own', 'Plain', 'Transition', 'Deferred']) {
    const p = await open('flick/' + s, { nogl: true, height: 900 }); await slow(p, s === 'Own' ? 6 : 4)
    for (const n of [0, 1]) {
      const b = await p.locator('[role=slider]').nth(n).boundingBox(); let stuck = 0, seen = 0
      const lens = () => p.evaluate(() => document.querySelectorAll('[data-glass-skip] [data-glass-host]:not([data-ending-style])').length)
      for (let i = 0; i < 12; i++) {
        const y = n ? b.y + 100 : b.y + 140
        p.mouse.move(b.x - 14, y); p.mouse.move(b.x + 4 + 3 * (i % 3), y); await settle(p, i % 3 * 8); await p.mouse.move(b.x - 14, y); await settle(p, 550)
        if (await lens()) stuck++; await p.mouse.move(b.x + 250, 880); await settle(p, 60)
      }
      ok(`${s} ${n ? 'line' : 'sankey'}: the pointer was over it and has gone, and so has the glass`, !stuck, `${stuck} of 12 stay`)
    }
    await p.done()
  }
}
