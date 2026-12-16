// rows: the tray's buttons, a row thrown away, several one after another
const K = require('./K.cjs')
module.exports = async ({ open, wait }) => { for (const slow of [1, 6]) { const h = await open('bank', { touch: true, width: 390, height: 844, init: K.init, slow, at: 'history' }), p = h.p
  const names = () => p.evaluate(() => [...document.querySelectorAll('li:not([inert])')].filter((e) => e.checkVisibility()).slice(0, 12).map((e) => e.innerText.split('\n')[0].slice(0, 9) + '|' + (e.innerText.match(/€[\d.]+/) ?? [''])[0]).join(', '))
  const row = async (n) => { const b = await p.locator('li:visible:not([inert])').nth(n).boundingBox(); return { x: 330, y: b.y + b.height / 2 } }
  const del = () => p.evaluate(() => [...document.querySelectorAll('button')].filter((e) => /Delete/.test(e.getAttribute('aria-label') ?? e.innerText) && e.checkVisibility({ opacityProperty: true })).map((e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round) }).filter((b) => b[2] > 20))
  console.log('slow', slow, await names())
  for (const n of [4, 6]) { await h.flick(await row(n), -130, 4, 10, 12); await wait(800); const d = await del(); console.log(' tray', JSON.stringify(d)); if (slow === 1) await h.shot('s1-tray' + n); if (d[0]) await h.tap({ x: d[0][0] + d[0][2] / 2, y: d[0][1] + d[0][3] / 2 }); await wait(1300); console.log(' pressed:', await h.log(), (await h.menus()).join()) }
  for (const gap of [1200, 400, 120]) { for (let i = 0; i < 3; i++) { await h.flick(await row(5), -300, 6, 8, 10); await wait(gap) } await wait(1800); console.log(' three thrown, gap', gap, await h.log()) }
  console.log(await names(), h.errs); await h.close() } }
