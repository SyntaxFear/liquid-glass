const { J, slow, touch, pics } = require('./lib.js')
module.exports = async (x) => { const { open, ok, settle } = x
  { const p = await open('a/DraPhoto', { nogl: true, touch: true, width: 390, height: 760, wait: 200 }); await slow(p, 4); await settle(p, 1800)
    const q = () => p.evaluate(() => { const r = [...document.querySelectorAll('[data-glass-drawing] path[fill="#ff383c"]')].filter((e) => !e.closest('button')).map((e) => e.getBoundingClientRect())[0], i = document.querySelector('[data-glass-drawing] img').getBoundingClientRect(); return { ink: r && [r.x - i.x, r.y - i.y, r.width].map(Math.round), img: [i.width, i.height].map(Math.round), n: window.draw?.strokes.length, y: i.y, x: i.x } })
    const a = await q(); ok('photo late: ink on its place', Math.abs(a.ink[0] - a.img[0] / 2) < 6 && Math.abs(a.ink[1] - a.img[1] / 2) < 8, J(a))
    await touch(p, 'touchStart', [[a.x + 50, a.y + 50]]); for (let i = 1; i < 8; i++) await touch(p, 'touchMove', [[a.x + 50 + i * 20, a.y + 50 + i * 5]]); await touch(p, 'touchEnd', []); await settle(p, 500)
    ok('finger: a line', (await q()).n === 2); await p.setViewportSize({ width: 760, height: 390 }); await settle(p, 900); const b = await q(); ok('turned: ink on its place', Math.abs(b.ink[0] - b.img[0] / 2) < 8 && Math.abs(b.ink[1] - b.img[1] / 2) < 10, J(b))
    // taken away in the middle of a line, and back
    await touch(p, 'touchStart', [[b.x + 50, b.y + 50]]); await touch(p, 'touchMove', [[b.x + 90, b.y + 70]]); await p.evaluate(() => window.mount(false)); await touch(p, 'touchEnd', []); await settle(p, 300); await p.evaluate(() => window.mount(true)); await settle(p, 1800); ok('back', (await q()).n === 1); await p.done() }
}
