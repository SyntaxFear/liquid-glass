// Workspace Switcher: a button that says where one is, and the menu of all the others.
module.exports = async ({ open, ok, settle }) => {
  const quiet = { nogl: true }
  const menu = (p) => p.locator('[role=menu]')
  const button = (p, name = /^Workspace: |^Choose/) => p.getByRole('button', { name, exact: true })
  const said = (p) => p.evaluate(() => (window.said ?? []).join())
  const on = (p) => p.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.innerText)
  const shut = async (p) => { for (let i = 0; i < 25; i++) { await settle(p, 80); if (!(await menu(p).isVisible().catch(() => false))) return true } return false }
  const now = (p) => button(p).getAttribute('aria-label')
  const checked = (p) => p.getByRole('menuitemradio', { checked: true }).allInnerTexts().then((t) => t.join().replace(/\s+/g, ' '))
  const press = async (p) => { await button(p).click(); await settle(p, 450) }
  const pick = (p, name) => p.getByRole('menuitemradio', { name }).click()

  const basic = async () => {
    const p = await open('workspace-switcher/Basic', quiet)
    ok('says where one is: the first, as nobody said', (await now(p)) === 'Workspace: Acme' && (await button(p).boundingBox()).height === 40)
    await press(p); ok('opens, four, the open one marked', (await p.getByRole('menuitemradio').count()) === 4 && (await checked(p)).includes('Acme 12 members'), await checked(p))
    ok('the list has a name', (await p.getByRole('group', { name: 'Workspaces' }).count()) >= 1); ok('a logo is not read', (await menu(p).getByRole('img').count()) === 0)
    await p.keyboard.press('Home'); await p.keyboard.press('h'); ok('letters find it by its name, not by its logo', (await on(p)).includes('Home'), await on(p))
    await p.keyboard.press('Enter'); ok('chosen: shut, told once, and the button says it', (await shut(p)) && (await said(p)) === 'home' && (await now(p)) === 'Workspace: Home', await said(p)); ok('the focus is on the button', (await on(p)) === 'Workspace: Home', await on(p))
    await p.keyboard.press('ArrowDown'); await settle(p, 450); ok('down opens it', await menu(p).isVisible()); await pick(p, /^Home/); await shut(p); ok('the open one again: nothing is told', (await said(p)) === 'home', await said(p))
    await press(p); await p.getByRole('menuitemradio', { name: /^Old/ }).click({ force: true }); await settle(p, 300); ok('one that is off stays', (await said(p)) === 'home' && (await menu(p).isVisible()))
    await p.keyboard.press('End'); ok('End is the new one', (await on(p)).includes('New workspace'), await on(p)); await p.keyboard.press('Enter'); ok('it runs yours', (await shut(p)) && (await said(p)) === 'home,add', await said(p))
    for (let i = 0; i < 5; i++) await button(p).click({ force: true }).catch(() => {}); await settle(p, 900); const s = await button(p).getAttribute('aria-expanded'); ok('pressed five times: open or shut, and says which', (s === 'true') === (await menu(p).isVisible().catch(() => false)), s); await p.done()
  }
  const data = async () => {
    const e = await open('workspace-switcher/Empty', quiet); ok('none: it asks', (await now(e)) === 'Choose a workspace'); await press(e); ok('and offers a new one, with no line and no heading', (await menu(e).innerText()).trim() === 'New workspace' && (await e.getByRole('separator').count()) === 0, await menu(e).innerText()); await e.done()
    const m = await open('workspace-switcher/Many', { ...quiet, width: 320, height: 420 }); await press(m); await m.keyboard.press('End'); await settle(m, 300)
    const s = await m.evaluate(() => { const r = document.querySelector('[role=menu]').getBoundingClientRect(), l = document.querySelector('[data-glass-list]'); return [r.left >= 0, r.right <= 320, r.top >= 0, r.bottom <= 420, l.scrollHeight > l.clientHeight, l.scrollWidth <= l.clientWidth, document.documentElement.scrollWidth <= 320] }); ok('sixty on a small phone: in the window, and it scrolls', s.every(Boolean), s.join())
    await m.keyboard.press('Home'); await m.keyboard.type('team 41'); await settle(m, 200); ok('typed, it goes there', (await on(m)).includes('Team 41'), await on(m)); await m.done()
    for (const width of [320, 900]) for (const dir of ['ltr', 'rtl']) { const p = await open('workspace-switcher/Long', { ...quiet, width, dir }); const b = await button(p).boundingBox(); await press(p); const r = await menu(p).boundingBox(); ok(`a long name at ${width} ${dir}: cut, in the window`, b.x >= 0 && b.x + b.width <= width && b.height === 40 && r.x >= 0 && r.x + r.width <= width && r.width <= 320, JSON.stringify([b, r]))
      const left = await p.evaluate(() => [...document.querySelectorAll('[role=menuitemradio]')].map((o) => { const c = getComputedStyle(o).direction === 'rtl'; const a = o.querySelector('[data-glass-avatar]').getBoundingClientRect(), n = o.querySelector('[dir=auto]').getBoundingClientRect(); return Math.round(c ? a.left - n.right : n.left - a.right) })); ok(`${width} ${dir}: every name begins beside its logo`, new Set(left).size === 1, left.join()); await p.done() }
  }
  const yours = async () => {
    const p = await open('workspace-switcher/Held', quiet)
    await p.evaluate(() => { window.how = 'no' }); await press(p); await pick(p, /^Home/); await shut(p); await settle(p, 500); ok('a parent that refuses: the old one', (await now(p)) === 'Workspace: Acme', await now(p))
    await p.evaluate(() => { window.how = 150 }); await press(p); await pick(p, /^Home/); await settle(p, 30); const at = await now(p); await shut(p); await settle(p, 300); ok('one that is late: it does not go back and forth', at === 'Workspace: Home' && (await now(p)) === 'Workspace: Home', at)
    await press(p); await p.evaluate(() => window.put(window.four.filter((o) => o.value !== 'home'))); await settle(p, 200); ok('the open one is taken away while it is open', (await now(p)) === 'Choose a workspace' && (await menu(p).isVisible()), await now(p)); await p.evaluate(() => window.put([])); await settle(p, 200); ok('and all of them', !(await p.getByRole('menuitemradio').count())); await p.keyboard.press('Escape'); await shut(p)
    await p.evaluate(() => { window.put(window.four); window.set('club') }); await settle(p, 100); ok('yours arrives', (await now(p)) === 'Workspace: Chess club'); await p.evaluate(() => window.set(null)); await settle(p, 100); ok('none', (await now(p)) === 'Choose a workspace'); await p.done()
    const l = await open('workspace-switcher/Late', quiet); const none = await now(l); await l.evaluate(() => window.come()); await settle(l, 100); ok('they come late: the first is open', none === 'Choose a workspace' && (await now(l)) === 'Workspace: Acme', `${none} ${await now(l)}`); await l.evaluate(() => window.front()); await settle(l, 100); ok('one put before it does not take its place', (await now(l)) === 'Workspace: Acme', await now(l)); await l.done()
  }
  const slow = async () => {
    for (const small of [false, true]) {
      const p = await open(`workspace-switcher/${small ? 'SlowSmall' : 'Slow'}`, quiet), busy = () => button(p).getAttribute('aria-busy'), wide = async () => (await button(p).boundingBox()).width
      const w0 = await wide(); await press(p); await pick(p, /^Home/); await shut(p); await settle(p, 500); ok(`${small}: on its way it says where to, and that it is busy`, (await now(p)) === 'Workspace: Home' && (await busy()) === 'true' && (!small || (await wide()) === w0))
      if (small) { const at = await button(p).evaluate((b) => { const a = b.querySelector('[data-glass-avatar]').getBoundingClientRect(), c = b.querySelector('[class*="bg-black"]').getBoundingClientRect(); return [a.left - c.left, a.top - c.top, a.width - c.width, a.height - c.height, b.innerText.trim()] }); ok('the dark lies on the logo alone, and no letter is under the mark', at.slice(0, 4).every((v) => Math.abs(v) < 0.6) && at[4] === '', at.join()) }
      await p.evaluate(() => window.end(true)); await settle(p, 100); ok(`${small}: there`, (await busy()) === null && (await now(p)) === 'Workspace: Home')
      await press(p); await pick(p, /^Chess/); await shut(p); await p.evaluate(() => window.end(false)); await settle(p, 150); ok(`${small}: it fails: the one before is back, and told once`, (await busy()) === null && (await now(p)) === 'Workspace: Home' && (await said(p)) === 'home,club,failed', `${await now(p)} ${await said(p)}`); await p.done()
    }
    const p = await open('workspace-switcher/Slow', quiet); await press(p); await pick(p, /^Home/); await shut(p); await p.evaluate(() => { window.one = window.end }); await press(p); await pick(p, /^Chess/); await shut(p); await p.evaluate(() => window.one(true)); await settle(p, 100)
    ok('two on their way: the last one counts', (await now(p)) === 'Workspace: Chess club' && (await button(p).getAttribute('aria-busy')) === 'true'); await p.evaluate(() => window.end(false)); await settle(p, 100); ok('and if it fails, the one that came through is back', (await now(p)) === 'Workspace: Home', await now(p)); await p.done()
  }
  const looks = async () => {
    const p = await open('workspace-switcher/Looks', {})
    for (const [size, px] of [['sm', 32], ['md', 40], ['lg', 48]]) { const b = await button(p, `${size}: Acme`).boundingBox(), c = await button(p, `small ${size}: Acme`).boundingBox(), i = await button(p, `small ${size}: Acme`).locator('[data-glass-avatar]').boundingBox(); ok(`${size}: ${px} px, and as a disc, the logo in its middle`, Math.abs(b.height - px) < 1 && Math.abs(c.width - px) < 1 && Math.abs(c.height - px) < 1 && Math.abs(i.x + i.width / 2 - c.x - c.width / 2) < 1, JSON.stringify([b, c, i])) }
    ok('in a bar it has no glass of its own', (await button(p, 'plain: Acme').locator('canvas').count()) === 0)
    const w = await p.evaluate(() => { const e = document.getElementById('own'), c = e.querySelector('svg').getBoundingClientRect(), b = e.getBoundingClientRect(); return [e.dataset.mine, Math.round(b.width), Math.round(b.right - c.right), window.refs] }); ok('id, data and class arrive, the ref once, the sign at its end', w[0] === 'yes' && w[1] === 240 && w[2] <= 12 && w[3] <= 2, w.join())
    await button(p, 'off: Acme').click({ force: true }); await settle(p, 300); ok('off: it does not open', !(await menu(p).isVisible().catch(() => false)))
    await button(p, 'plain: Acme').click(); await settle(p, 1200); ok('out of a bar it opens, whole', (await menu(p).evaluate((m) => +getComputedStyle(m.querySelector('[data-glass-list]')).opacity)) === 1); await p.keyboard.press('Escape'); await shut(p)
    await button(p, 'own: Acme').click(); await settle(p, 1200); ok('your items stand under the list', (await p.getByRole('menuitem', { name: 'Settings' }).isVisible()) && (await p.getByRole('separator').count()) === 1); await p.done()
    const f = await open('workspace-switcher/InForm', quiet); for (const b of [0, 1]) { await button(f).nth(b).click(); await settle(f, 400); await f.keyboard.press('Escape'); await shut(f) } ok('in a form no press sends it', !(await said(f)).includes('sent')); await f.done()
    const d = await open('workspace-switcher/InDialog', quiet); await settle(d, 500); await press(d); await d.keyboard.press('Escape'); await settle(d, 600); ok('in a dialog Escape closes the menu alone', (await d.getByText('Work', { exact: true }).isVisible()) && !(await said(d)).includes('dialog')); await d.done()
    const t = await open('workspace-switcher/Basic', { ...quiet, touch: true, width: 390, reduced: true, dir: 'rtl' }); await button(t).tap(); await settle(t, 400); await t.getByRole('menuitemradio', { name: /^Home/ }).tap(); ok('a finger, right to left, less motion', (await shut(t)) && (await said(t)) === 'home'); await t.done()
    const s = await open('workspace-switcher/InSidebar', { ...quiet, width: 900 }); await s.getByRole('button', { name: 'Acme' }).click(); await settle(s, 500); await pick(s, /^Home/); ok('on a row of a sidebar', (await shut(s)) && (await said(s)) === 'home' && (await on(s)).includes('Acme')); await s.done()
    const g = await open('workspace-switcher/Going'); for (let i = 0; i < 6; i++) { await g.evaluate((v) => window.there(v), i % 2 === 1); await settle(g, 70) } await g.evaluate(() => window.there(false)); await settle(g, 200); ok('taken away while it opens: nothing is left', (await menu(g).count()) === 0 && (await g.evaluate(() => !document.querySelector('[inert]') && getComputedStyle(document.body).overflow !== 'hidden'))); await g.done()
  }

  await Promise.all([basic(), data(), yours()])
  await Promise.all([slow(), looks()])
}
