module.exports = async ({ open }) => {
  const S = __dirname + '/'
  for (const reduced of [false, true]) {
  const p = await open('mail', { nogl: true, phone: true, reduced }); const c = await p.context().newCDPSession(p); console.log('=== reduced', reduced)
  const T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  const drag = async (id, by, ms = 12, dy = 0) => { const b = await p.locator(`[data-id="${id}"]:not([inert])`).boundingBox(); const x = b.x + b.width - 30, y = b.y + b.height / 2; await T('touchStart', x, y); for (let i = 1; i <= 12; i++) { await T('touchMove', x - (by * i) / 12, y + (dy * i) / 12); await p.waitForTimeout(ms) } await p.waitForTimeout(120); await T('touchEnd') }
  const st = async (n, w = 1100) => { await p.waitForTimeout(w); console.log(n, JSON.stringify(await p.evaluate(() => ({ g: [...document.querySelectorAll('[data-g]')].map((g) => [...g.children].map((r) => r.dataset.id + (r.hasAttribute('data-selected') || r.querySelector('[data-selected]') ? '!' : '') + (r.inert ? '*' : '') + (r.hasAttribute('data-folded') ? 'F' : '') + (Math.round(r.getBoundingClientRect().height)) + (r.querySelector('[data-glass-item-cut] > div:last-child').style.translate ?? ''))), a: document.activeElement.tagName, log: window.log.splice(0), sel: document.documentElement.scrollWidth - innerWidth })))) }
  const tap = async (l) => { const b = await l.boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2) }
  await drag('Mei', 320); await st('full swipe', 200); await st('later'); await p.evaluate(() => document.querySelector('[data-undo]').click()); await st('undo')
  await drag('Mei', 230); await st('drawn 230'); await tap(p.locator('[data-id=Mei] button[aria-label=Archive]')); await st('archive pressed', 60); await st('later')
  await drag('Kofi', 215); await st('open Kofi'); await tap(p.locator('[data-id=Kofi] button[aria-label=Pin]')); await st('pin')
  await drag('Priya', 215); await st('open Priya'); await drag('Lena', 215); await st('open Lena: Priya shut'); await tap(p.locator('[data-id=Lena] [data-glass-item-press]')).catch((e) => console.log(e.message.slice(0, 80))); await st('tap shuts'); await tap(p.locator('[data-id=Lena] [data-glass-item-press]')); await st('tap opens')
  await drag('Ana', 320); await drag('Bilal', 320); await st('two in a row'); await p.fill('input', 'l'); await st('filter l'); await drag('Lena', 320); await st('gone under filter'); await p.fill('input', ''); await st('filter off')
  await drag('Tomas', 320); await p.fill('input', 'zz'); await st('filter while it goes'); await p.fill('input', ''); await st('off')
  await p.locator('[data-stage]').screenshot({ path: S + `swipe-${reduced}.png` })
  }
}
