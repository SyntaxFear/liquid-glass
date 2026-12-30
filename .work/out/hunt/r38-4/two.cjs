const { rest } = require('./rig.cjs'), fs = require('fs')
const shot = (p, n) => p.screenshot({ path: __dirname + '/pic/' + n + '.png' })
module.exports = async ({ open, ok }) => {
  const W = process.env.W2 || 'hpd', J = [(async () => {
    const p = await open('two/Held', { width: 300, height: 400 }); const band = () => p.evaluate(() => [...document.querySelectorAll('[data-wheel-window] span')].filter((e) => { const r = e.getBoundingClientRect(), b = e.closest('[data-wheel-window]').getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.5 && e.textContent && Math.abs(r.y + r.height / 2 - b.y - b.height / 2) < 6 }).map((e) => e.textContent).join())
    const b = await p.locator('[data-wheel]').boundingBox(), x = b.x + 20, y = b.y + b.height / 2
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y - 30, { steps: 4 }); await p.evaluate(() => set(7)); await p.waitForTimeout(200); await p.mouse.move(x, y - 40, { steps: 3 }); await p.waitForTimeout(200); await p.mouse.up(); await p.waitForTimeout(2500)
    ok('held, value from outside: band = value', await band() === String(await p.evaluate(() => v)), await band() + ' ' + await p.evaluate(() => v + ' ' + JSON.stringify(window.told)))
    await p.mouse.down(); await p.mouse.move(x, y - 60, { steps: 4 }); await p.evaluate(() => opts([5, 6, 7, 8])); await p.waitForTimeout(100); await p.mouse.up(); await p.waitForTimeout(2500); ok('held, other list', await band() === String(await p.evaluate(() => v)), await band() + ' ' + await p.evaluate(() => v))
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 60, { steps: 2 }); await p.mouse.up(); await p.evaluate(() => opts([])); await p.waitForTimeout(120); await p.evaluate(() => opts([1, 2, 3])); await p.waitForTimeout(2500); ok('emptied while gliding', true, await band() + ' ' + await p.evaluate(() => v)); await shot(p, 'held'); await p.done()
  }), (async () => {
    for (const theme of (process.env.TH || 'light,dark').split(',')) {
      const p = await open('two/Pop', { width: 420, height: 560, theme }); await p.locator('input').first().click(); await rest(p); await shot(p, 'pop1' + theme)
      await p.evaluate(() => loc('ka')); await rest(p); await shot(p, 'pop2' + theme); await p.evaluate((t) => { document.documentElement.dataset.theme = t }, theme === 'dark' ? 'light' : 'dark'); await rest(p); await shot(p, 'pop3' + theme)
      await p.evaluate(() => { document.documentElement.dir = 'rtl'; cs(['FR', 'DE']) }); await rest(p); await shot(p, 'pop4' + theme); await p.done()
    }
  }), (async () => { for (const theme of (process.env.TH || 'light,dark').split(',')) { const p = await open('two/DlgO', { width: 420, height: 700, theme }); await p.evaluate(() => show(true)); await rest(p); await shot(p, 'dlg' + theme); await p.done() } })]; await Promise.all(J.filter((_, i) => W.includes('hpd'[i])).map((f) => f()))
}
