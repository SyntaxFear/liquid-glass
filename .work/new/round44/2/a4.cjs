const { slow, mode, frames, told, touch } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const card = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-hotspot-card],[role=dialog]')].filter((e) => e.checkVisibility({ opacityProperty: true })).map((e) => e.getAttribute('aria-label')).join())
  for (const m of ['raf', 'transition']) {
    const p = await open('a4/SpotsList', { nogl: true, height: 800 }); await mode(p, m); await slow(p, 4)
    const pt = (n) => p.locator('[data-glass-hotspot] > button').nth(n)
    await pt(0).click(); await settle(p, 600); ok(`spots ${m}: one opens`, (await card(p)) === 'bakery', await card(p))
    await pt(2).click(); await settle(p, 900); ok(`spots ${m}: another takes its place`, (await card(p)) === 'books', await card(p))
    for (const n of [0, 1, 2, 1, 0]) { await pt(n).click({ force: true, noWaitAfter: true }); await settle(p, 90) } await settle(p, 1000); console.log(m, 'pressed quickly 0 1 2 1 0:', await card(p))
    await p.keyboard.press('Escape'); await settle(p, 700); ok(`spots ${m}: Escape`, (await card(p)) === '')
    await p.getByRole('button', { name: 'Go rooms' }).click(); await settle(p, 700); ok(`spots ${m}: from the list`, (await card(p)) === 'rooms', await card(p)); await p.getByRole('button', { name: 'Go books' }).click(); await settle(p, 900); ok(`spots ${m}: from the list, another`, (await card(p)) === 'books', await card(p))
    await p.getByRole('button', { name: 'Done' }).click(); await settle(p, 700); ok(`spots ${m}: done`, (await card(p)) === ''); await p.done()
  }
  const g = await open('a4/SpotsFree', { theme: 'dark', touch: true, width: 390, height: 700 }); await slow(g, 4); await g.locator('[data-glass-hotspot] > button').nth(1).tap(); await settle(g, 200); await g.touchscreen.tap(200, 600); await settle(g, 150); await g.locator('[data-glass-hotspot] > button').nth(2).tap(); await settle(g, 1500); await g.screenshot({ path: __dirname + '/h1.png' }); ok('phone: one card', (await card(g)) === 'books', await card(g)); await g.done()
  const a = await open('a4/Apps', {}); await slow(a, 4); const t = a.getByRole('button', { name: 'Apps' }); await t.click(); await settle(a, 180); await a.keyboard.press('Escape'); await settle(a, 120); await t.click(); await settle(a, 1800); await a.screenshot({ path: __dirname + '/h2.png', clip: { x: 0, y: 0, width: 600, height: 340 } }); await a.done()
}
