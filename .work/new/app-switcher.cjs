// App Switcher: a button that opens into a grid of links.
module.exports = async ({ open, ok, settle }) => {
  const APP = '[data-glass-app]', quiet = { nogl: true }
  const pane = (p) => p.locator('[data-slot=popover-content]').filter({ has: p.locator(`${APP}, p`) })
  const button = (p, name = 'Apps') => p.getByRole('button', { name, exact: true })
  const said = (p) => p.evaluate(() => (window.said ?? []).join())
  const focus = (p) => p.evaluate(() => (document.activeElement?.matches('[data-glass-app]') ? document.activeElement.textContent.replace(/^(.)(?=\1)/u, '') : document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName))
  const shut = async (p) => { for (let i = 0; i < 25; i++) { await settle(p, 80); if (!(await pane(p).isVisible().catch(() => false))) return true } return false }

  const basic = async () => {
    const p = await open('app-switcher/Basic', quiet)
    await button(p).click(); await settle(p, 500)
    ok('opens as a pane with the name of the button', (await p.getByRole('dialog', { name: 'Apps' }).count()) === 1)
    ok('a list of five, the open one marked and seen as such', (await p.getByRole('listitem').count()) === 5 && (await p.locator(`${APP}[aria-current=true]`).allTextContents()).join() === 'Calendar' && await p.locator(`${APP}[aria-current]`).evaluate((e) => getComputedStyle(e).fontWeight === '600'))
    ok('the focus is on the open one', (await focus(p)) === 'Calendar', await focus(p))
    const cells = await p.locator(APP).evaluateAll((all) => all.map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round) }))
    ok('three beside each other, alike, none on another', cells[0][1] === cells[2][1] && cells[3][1] > cells[0][1] + cells[0][3] && cells[1][0] === cells[0][0] + cells[0][2] + 4 && new Set(cells.map((c) => c[2])).size === 1, JSON.stringify(cells))
    ok('all of one height in the first row', cells[0][3] === cells[1][3] && cells[1][3] === cells[2][3])
    await p.keyboard.press('ArrowLeft'); const left = await focus(p); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown')
    ok('left, round and back, down', left === 'Mail' && (await focus(p)) === 'Pay', `${left} ${await focus(p)}`)
    await p.keyboard.press('ArrowRight'); const off = await focus(p); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 200)
    ok('one that is off is reached and not chosen, and down stays at the last row', off === 'Off' && (await focus(p)) === 'Off' && (await said(p)) === 'open' && (await pane(p).isVisible()), `${off} ${await said(p)}`)
    await p.keyboard.press('ArrowUp'); await p.keyboard.press('End'); await p.keyboard.press('Home'); await p.keyboard.press('ArrowUp')
    ok('up, End, Home', (await focus(p)) === 'Mail', await focus(p))
    await p.keyboard.press('Enter'); ok('chosen: it closes, and says it once', (await shut(p)) && (await said(p)) === 'open,mail,shut' || (await said(p)) === 'open,shut,mail', await said(p))
    ok('the focus is on the button', (await focus(p)) === 'Apps', await focus(p))
    await p.keyboard.press('Enter'); await settle(p, 500); ok('and next time on the one that is open now', (await focus(p)) === 'Mail', await focus(p))
    const n = await said(p); await p.keyboard.press('Space'); await shut(p); ok('the open one again: only closed', (await said(p)) === `${n},shut`, await said(p))
    await button(p).click(); await settle(p, 400); await p.keyboard.press('Escape'); ok('Escape closes', (await shut(p)) && (await focus(p)) === 'Apps')
    await button(p).click(); await settle(p, 400); await p.mouse.click(700, 500); ok('a press outside closes', await shut(p)); await p.done()
  }
  const links = async () => {
    const p = await open('app-switcher/Basic', quiet); await button(p).click(); await settle(p, 400)
    ok('with an address it is a link, without one a button', (await p.getByRole('link', { name: 'Pay', exact: true }).count()) === 1 && (await p.locator(`button${APP}`).count()) === 4)
    await p.getByRole('link', { name: 'Pay' }).click({ modifiers: ['Shift'] }).catch(() => {}); await settle(p, 200)
    ok('opened beside this page, it stays as it is', (await pane(p).isVisible()) && !(await said(p)).includes('pay'), await said(p))
    await p.bringToFront(); await p.getByRole('link', { name: 'Pay' }).click(); ok('pressed, it is followed and told', (await shut(p)) && p.url().endsWith('#pay') && (await said(p)).includes('pay'), p.url()); await p.done()
    const e = await open('app-switcher/Empty', quiet); await button(e).click(); await settle(e, 400); ok('none: it says so', (await pane(e).innerText()).trim() === 'No apps'); await e.done()
    const t = await open('app-switcher/Two', quiet); await button(t).click(); await settle(t, 400); ok('two are two wide, and what is yours stands under them', (await pane(t).evaluate((x) => x.offsetWidth)) < 200 && (await t.getByRole('separator').count()) === 1)
    ok('Tab goes from the grid to it', (await focus(t)) === 'Mail' && (await t.keyboard.press('Tab'), await t.evaluate(() => document.activeElement.textContent)) === 'All apps'); await t.done()
  }
  const many = async () => {
    const p = await open('app-switcher/Many', { ...quiet, height: 500 }); await button(p).click(); await settle(p, 500)
    const s = () => p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(), o = document.querySelector('[data-slot=popover-content]').getBoundingClientRect(); return { top: o.top, bottom: o.bottom, a: r.top, b: r.bottom, text: document.activeElement.textContent } })
    let at = await s(); ok('forty in a low window: the pane is in it, and the open one in sight', at.top >= 0 && at.bottom <= 500 && at.a >= at.top - 1 && at.b <= at.bottom + 1 && at.text.includes('App 30'), JSON.stringify(at))
    await p.keyboard.press('ArrowDown'); await settle(p, 200); at = await s(); ok('four beside each other: down is four on', at.text.includes('App 34') && at.b <= at.bottom + 1, JSON.stringify(at)); await p.done()
    const q = await open('app-switcher/Many', { ...quiet, width: 320, height: 480 }); await button(q).click(); await settle(q, 500)
    const w = await q.evaluate(() => { const o = document.querySelector('[data-slot=popover-content]').getBoundingClientRect(); const l = document.querySelector('[data-glass-list]'); return [o.left >= 0, o.right <= 320, document.documentElement.scrollWidth <= 320, l.scrollWidth <= l.clientWidth + 1] }); ok('320 px: fewer beside each other, nothing out of it', w.every(Boolean), w.join()); await q.done()
    const l = await open('app-switcher/Long', { ...quiet, dir: 'rtl' }); await button(l).click(); await settle(l, 400); const c = await l.locator(APP).evaluateAll((all) => all.map((x) => x.scrollWidth <= x.clientWidth)); ok('long names stay in their cell', c.every(Boolean)); await l.keyboard.press('ArrowLeft'); ok('right to left: turned round', (await focus(l)).includes('خريطة'), await focus(l)); await l.done()
  }
  const yours = async () => {
    const p = await open('app-switcher/Held', quiet); const current = () => p.locator(`${APP}[aria-current]`).allTextContents().then((x) => x.join())
    await p.evaluate(() => { window.how = 'no' }); await button(p).click(); await settle(p, 400); await p.locator(APP).nth(2).click(); await shut(p); await settle(p, 400); await button(p).click(); await settle(p, 400)
    ok('a parent that refuses: the old one stays', (await current()) === 'Mail', await current())
    await p.evaluate(() => { window.how = 200 }); await p.locator(APP).nth(2).click(); await settle(p, 900); await button(p).click(); await settle(p, 400); ok('one that answers late', (await current()) === 'Notes', await current())
    await p.evaluate(() => window.put(window.five.filter((a) => a.value !== 'notes'))); await settle(p, 200); ok('the one with the focus is taken away while it is open: the next has it', (await focus(p)) === 'Pay' && (await pane(p).isVisible()), await focus(p))
    await p.evaluate(() => window.put([])); await settle(p, 200); ok('all are', (await pane(p).innerText()).includes('No apps')); await p.evaluate(() => { window.put(window.five.slice(0, 1)); window.show(false) }); ok('shut by you', await shut(p)); await p.evaluate(() => window.show(true)); await settle(p, 400); ok('opened by you', await pane(p).isVisible()); await p.done()
  }
  const looks = async () => {
    const p = await open('app-switcher/Looks', {})
    for (const [size, px] of [['sm', 32], ['md', 40], ['lg', 48]]) for (const name of [size, `plain ${size}`]) {
      const b = button(p, name), r = await b.boundingBox(), i = (await b.locator('svg').boundingBox()).width; ok(`${name} is ${px} px, its dots ${px / 2}`, Math.abs(r.width - px) < 1 && Math.abs(i - px / 2) < 1, `${r.width} ${i}`)
    }
    ok('in a bar it has no glass of its own', await button(p, 'plain md').evaluate((b) => getComputedStyle(b).borderTopWidth === '0px'))
    ok('id, data and class arrive, the ref once', await p.evaluate(() => { const e = document.getElementById('own'); return e.dataset.mine === 'yes' && Math.round(e.getBoundingClientRect().width) === 64 && window.refs <= 2 }), await p.evaluate(() => window.refs))
    await button(p, 'off').click({ force: true }); await settle(p, 300); ok('off: it does not open', !(await p.getByRole('dialog', { name: 'off' }).isVisible().catch(() => false)))
    await button(p, 'plain md').click(); await settle(p, 1200); ok('out of a bar it opens, whole', await p.getByRole('dialog', { name: 'plain md' }).isVisible()); await p.done()
    const f = await open('app-switcher/InForm', quiet); await button(f).click(); await settle(f, 400); await f.locator(APP).nth(1).click(); await settle(f, 400); ok('in a form no press sends it', !(await said(f)).includes('sent')); await f.done()
    const d = await open('app-switcher/InDialog', quiet); await settle(d, 500); await button(d).click(); await settle(d, 500); await d.keyboard.press('ArrowRight'); await d.keyboard.press('Escape'); await settle(d, 600); ok('in a dialog Escape closes the pane alone', (await d.getByText('Work').isVisible()) && !(await said(d)).includes('dialog'), await said(d)); await d.done()
    const t = await open('app-switcher/Basic', { ...quiet, touch: true, width: 390, reduced: true }); await button(t).tap(); await settle(t, 400); await t.locator(APP).nth(2).tap(); ok('a finger, less motion', (await shut(t)) && (await said(t)).includes('notes')); await t.done()
    const g = await open('app-switcher/Going'); for (let i = 0; i < 6; i++) { await g.evaluate((v) => window.there(v), i % 2 === 1); await settle(g, 70) } await g.evaluate(() => window.there(false)); await settle(g, 200); ok('taken away while it opens: nothing is left', (await g.locator('[data-slot=popover-content]').count()) === 0 && (await g.evaluate(() => !document.querySelector('[inert]') && getComputedStyle(document.body).overflow !== 'hidden'))); await g.done()
  }
  const judged = async () => {
    // Both judges, first time.
    const p = await open('app-switcher/Uneven', quiet); await button(p).click(); await settle(p, 400)
    const tall = await p.locator(APP).evaluateAll((all) => all.map((x) => Math.round(x.getBoundingClientRect().height))); ok('a row is equally tall', new Set(tall).size === 1, tall.join())
    const titles = []; for (let i = 0; i < 3; i++) { await p.locator(APP).nth(i).hover(); titles.push(await p.locator(APP).nth(i).getAttribute('title')) }
    ok('only a cut name is whole under the pointer', !titles[0] && !titles[1] && titles[2]?.endsWith('hold'), titles.join('|'))
    await p.locator(APP).nth(1).click({ modifiers: ['Shift'] }); await settle(p, 600); ok('no link: a key held changes nothing', (await said(p)).includes('b') && !(await pane(p).isVisible().catch(() => false)), await said(p)); await p.done()
  }

  await Promise.all([basic(), links(), many()])
  await Promise.all([yours(), looks(), judged()])
}
