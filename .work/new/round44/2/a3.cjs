const { slow, mode, frames, told, touch } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const card = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-hotspot-card],[role=dialog]')].filter((e) => e.checkVisibility({ opacityProperty: true })).map((e) => e.getAttribute('aria-label')).join())
  for (const m of ['raf', 'transition', 'deferred', 'late']) {
    const p = await open('a3/Apps', { nogl: true }); await mode(p, m); await slow(p, 4)
    const t = p.getByRole('button', { name: 'Apps' })
    await t.click(); await settle(p, 700); ok(`apps ${m}: opens`, (await card(p)) === 'Apps', await card(p))
    ok(`apps ${m}: focus on the open one`, (await p.evaluate(() => document.activeElement.textContent)).includes('Mail'), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80)))
    for (const k of ['ArrowRight', 'ArrowDown', 'Enter']) { await p.keyboard.press(k); await settle(p, 50) }
    await settle(p, 900); ok(`apps ${m}: chosen with the keys`, (await p.evaluate(() => window.value)) === 'people' && (await card(p)) === '' && (await told(p)) === '["people"]', (await told(p)) + (await card(p)))
    ok(`apps ${m}: the focus is back`, (await p.evaluate(() => document.activeElement.getAttribute('aria-label'))) === 'Apps')
    // open and shut quickly, 5 presses
    for (let i = 0; i < 5; i++) { await t.click({ force: true, noWaitAfter: true }); await settle(p, 150) } await settle(p, 1200)
    const o = await p.evaluate(() => window.open_ ?? window['open']); console.log(m, 'after five presses', JSON.stringify(await card(p)), await told(p, 'open'))
    ok(`apps ${m}: button and pane agree`, (await t.getAttribute('aria-expanded')) === String(!!(await card(p))))
    if (!(await card(p))) { await t.click(); await settle(p, 600) }
    await p.locator('[data-glass-app]', { hasText: 'Notes' }).click(); await settle(p, 900); ok(`apps ${m}: chosen with the mouse`, (await p.evaluate(() => window.value)) === 'notes' && !(await card(p)), await told(p)); ok(`apps ${m}: rests`, (await frames(p)) === '0 0', await frames(p)); await p.done()
  }
  { const p = await open('a3/AppsLinks', { nogl: true }); await slow(p, 4); const t = p.getByRole('button', { name: 'Apps' }); await t.click(); await settle(p, 500)
    const w = async () => p.evaluate(() => { const e = document.querySelector('[role=dialog]').getBoundingClientRect(); return [Math.round(e.width), Math.round(e.height), e.left >= 0] })
    const e0 = await w(); await p.evaluate(() => window.apps(2)); await settle(p, 300); await p.evaluate(() => window.apps(6)); await settle(p, 700); const a = await w(); console.log('late apps', JSON.stringify([e0, a]))
    await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); console.log(await p.evaluate(() => document.activeElement.textContent)); await p.locator('[data-glass-app]', { hasText: 'Notes' }).click(); await settle(p, 700); ok('a link goes there and is marked', p.url().endsWith('#notes') && (await p.locator('#now').textContent()) === 'notes'); await p.done() }
  for (const m of ['raf', 'transition']) {
    const p = await open('a3/SpotsList', { nogl: true, height: 800 }); await mode(p, m); await slow(p, 4)
    const pt = (n) => p.locator('[data-glass-hotspot] button').nth(n)
    await pt(0).click(); await settle(p, 600); ok(`spots ${m}: one opens`, (await card(p)) === 'bakery', await card(p))
    await pt(2).click(); await settle(p, 900); ok(`spots ${m}: another takes its place`, (await card(p)) === 'books', await card(p))
    for (const n of [0, 1, 2, 1, 0]) { await pt(n).click({ force: true, noWaitAfter: true }); await settle(p, 90) } await settle(p, 1000); console.log(m, 'pressed quickly 0 1 2 1 0:', await card(p))
    await p.keyboard.press('Escape'); await settle(p, 700); ok(`spots ${m}: Escape`, (await card(p)) === '')
    await p.getByRole('button', { name: 'Go rooms' }).click(); await settle(p, 700); ok(`spots ${m}: from the list`, (await card(p)) === 'rooms', await card(p)); await p.getByRole('button', { name: 'Go books' }).click(); await settle(p, 900); ok(`spots ${m}: from the list, another`, (await card(p)) === 'books', await card(p))
    await p.getByRole('button', { name: 'Done' }).click(); await settle(p, 700); ok(`spots ${m}: done`, (await card(p)) === ''); await p.done()
  }
}
