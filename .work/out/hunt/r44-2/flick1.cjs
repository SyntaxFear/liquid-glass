const { slow } = require('./u.cjs')
// The pointer goes over it at an ordinary speed: one place a frame, awaited, no throttling and 4.
module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Own', 'Transition']) for (const rate of [1, 4]) {
    const p = await open('flick1/' + s, { nogl: true, height: 900 }); await slow(p, rate)
    const b = await p.locator('[role=slider]').first().boundingBox(); let stuck = 0, all = 0
    for (let i = 0; i < 15; i++) { const y = b.y + 60 + 10 * i; for (const x of [-60, -30, 5, -30, -60]) { await p.mouse.move(b.x + x, y); await settle(p, 8) }; await settle(p, 500); if (await p.evaluate(() => document.querySelectorAll('[data-glass-skip] [data-glass-host]:not([data-ending-style])').length)) stuck++; await p.mouse.move(b.x + 250, 880); await settle(p, 60) }
    ok(`${s}, ${rate} times slower`, !stuck, `${stuck} of 15 stay`); await p.done()
  }
}
