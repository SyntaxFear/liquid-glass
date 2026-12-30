const fs = require('fs'), D = __dirname + '/pairs'
module.exports = async ({ open, ok, settle }) => {
  fs.mkdirSync(D, { recursive: true })
  const p = await open('pairs/All', { nogl: true, width: 1450, height: 2050, quiet: true, dir: process.env.RTL ? 'rtl' : 'ltr' })
  const from = +(process.env.FROM ?? 0), ways = []; for (let a = 0; a < 9; a++) ways.push([a, (a + 1) % 9], [a, (a + 4) % 9])
  for (const [a, b] of ways.slice(from, from + 9)) {
    await p.evaluate((a) => go(a, true), a); await settle(p, 1500); if (process.env.HOP) { await p.evaluate((b) => go(b, false), (b + 3) % 9); await settle(p, 90) } await p.evaluate((b) => go(b, false), b); await settle(p, 1900); await p.screenshot({ path: `${D}/${a}-${b}-moved.png` })
    await p.evaluate((b) => go(b, true), b); await settle(p, 1900); await p.screenshot({ path: `${D}/${a}-${b}-fresh.png` })
  }
  const boxes = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-c]')].map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.c, [r.left, r.top, r.right, r.bottom].map(Math.round)] })))
  fs.writeFileSync(`${D}/boxes.json`, JSON.stringify(boxes)); ok('errors', !p.errs.length, [...new Set(p.errs)].join('\n').slice(0, 1500)); await p.done()
}
