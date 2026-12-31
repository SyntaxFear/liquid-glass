module.exports = async ({ open, ok, settle }) => {
  const O = '/tmp/r443-b-'
  for (const [t, width, touch] of [['light', 1000, false], ['dark', 390, true]]) {
    if (process.env.LAST && t === 'light') continue; const o = { theme: t, width, touch, height: touch ? 800 : 760, wait: 2200, timeout: 40000 }, shot = async (p, n) => { await p.screenshot({ path: `${O}${n}-${t}.png` }); await p.done() }
    let p; if (!process.env.LAST) {
    p = await open('p2/Podium', o); for (let i = 1; i < 5; i++) { await p.evaluate((i) => window.seed(i), i); await settle(p, 150) } await settle(p, 1800); await shot(p, 'board')
    p = await open('p2/Pay', o); await p.evaluate(() => window.kind('error')); await settle(p, 100); await p.evaluate(() => window.kind('done')); await settle(p, 1800); await shot(p, 'pay')
    p = await open('p2/Top', o); await p.evaluate(() => scrollTo(0, 2500)); await settle(p, 300); await p.evaluate(() => scrollTo(0, 100)); await settle(p, 60); await p.evaluate(() => scrollTo(0, 3000)); await settle(p, 1800); await shot(p, 'top')
    }
    p = await open('p2/Defer', o); const b = await p.evaluate(() => { const r = document.querySelectorAll('[data-mark=bar]')[1].getBoundingClientRect(); return { x: r.x + r.width / 3, y: r.y + r.height / 2 } }); if (!touch) { await p.mouse.move(b.x, b.y); await p.mouse.down(); await p.mouse.move(b.x + 50, b.y); await p.mouse.move(b.x + 100, b.y); await p.mouse.up() } else await p.touchscreen.tap(b.x, b.y); await settle(p, 2000); await shot(p, 'gantt')
    p = await open('p2/LockNow', o); await p.evaluate(() => window.lock(true)); await settle(p, 100); await p.evaluate(() => window.lock(false)); await settle(p, 100); await p.evaluate(() => window.lock(true)); await settle(p, 2200); await shot(p, 'lock')
  }
}
