const L = require('./lib.cjs'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.TH ?? 'dark', touch = !!process.env.TOUCH, o = { theme, touch, width: touch ? 390 : 1280, height: touch ? 1500 : 1000, wait: 1500, timeout: 30000 }
  const p = await open('studio2/Sound', o), T = (l) => (touch ? l.tap() : l.click()), B = (n) => p.getByRole('button', { name: n, exact: true })
  await T(p.getByRole('tab', { name: 'Rock' }).or(p.getByRole('radio', { name: 'Rock' })).first())
  // a finger draws a line and pulls a band
  const hand = async (x, y, X, Y) => { if (touch) { const c = await p.context().newCDPSession(p); const e = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await e('touchStart', x, y); for (let i = 1; i <= 8; i++) { await e('touchMove', x + ((X - x) * i) / 8, y + ((Y - y) * i) / 8); await settle(p, 30) } await e('touchEnd') } else { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(x + ((X - x) * i) / 8, y + ((Y - y) * i) / 8); await settle(p, 30) } await p.mouse.up() } }
  const c = await p.getByRole('slider').nth(1).evaluate((e) => { let a = e; while (a.getBoundingClientRect().height < 80) a = a.parentElement; const b = a.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y, h: b.height } })
  await hand(c.x, c.y + c.h * 0.38, c.x, c.y + c.h * 0.8); await settle(p, 1500); console.log(await p.locator('[data-eq]').innerText()); const eq = (await p.locator('[data-eq]').innerText()).split(' / ')[0].split(',').map(Number)
  await T(B('Power')); await settle(p, 800); await L.shot(p, `u-${theme}-off`); await T(B('Power')); await T(B('Ground')); await T(B('Note')); await settle(p, 1500); await p.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0) }); await p.mouse.move(2, 2); console.log('quiet', await L.quiet(p, 12000)); await L.rest(p, ok, 'studio')
  const a = await p.screenshot(); fs.writeFileSync(`${__dirname}/u-${theme}-live.png`, a); const BA = await L.boxes(p); await p.done()
  const f = await open('studio2/Sound&s=' + encodeURIComponent(JSON.stringify({ eq, ground: 'b', note: true })), o); await f.mouse.move(2, 2); await settle(f, 1500); await L.quiet(f, 9000); const b = await f.screenshot(); fs.writeFileSync(`${__dirname}/u-${theme}-fresh.png`, b)
  console.log('PIX', JSON.stringify(await L.pdiff(f, a, b, 2))); console.log('BOX', JSON.stringify(L.diff(BA, await L.boxes(f))))
}
