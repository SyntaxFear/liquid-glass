// User Menu: who is signed in, on a button that says so and opens a menu that says so.
module.exports = async ({ open, ok, settle }) => {
  const menu = (p) => p.locator('[role=menu]')
  const log = (p, n) => p.evaluate((n) => window[n] ?? [], n)
  const on = (p) => p.evaluate(() => document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label'))
  const button = (p, name = 'Account: Ana Beridze') => p.getByRole('button', { name, exact: true })
  const shut = async (p) => { await settle(p, 700); return !(await menu(p).isVisible().catch(() => false)) }
  const parts = [
    async (s, n) => {
      const p = await open('user-menu/Basic', { nogl: true })
      ok('named by whose it is', await button(p).count() === 1); s = await button(p).boundingBox(); ok('a disc of 40 px', s.width === 40 && s.height === 40, JSON.stringify(s))
      await button(p).click(); await settle(p, 600)
      ok('opens, and says who at its head', await menu(p).isVisible() && await p.getByRole('group', { name: 'Ana Beridze ana@example.com' }).count() === 1, await p.evaluate(() => document.querySelector('[role=menu] [role=group]')?.outerHTML.slice(0, 300)))
      ok('the picture is not read a second time', await menu(p).getByRole('img').count() === 0)
      await p.keyboard.press('ArrowDown'); const first = await on(p); await p.keyboard.press('ArrowDown'); ok('the head is no stop of the arrow keys', [first, await on(p)].every((t) => ['Settings', 'Sign out'].includes(t)), first)
      await p.keyboard.press('Escape'); ok('Escape closes, and the focus is on the button', await shut(p) && (await on(p)).includes('AB'), await on(p))
      await p.keyboard.press('Enter'); await settle(p, 500); ok('Enter opens at the first item', await on(p) === 'Settings', await on(p)); await p.keyboard.press('s'); await p.keyboard.press('i'); ok('letters go to an item', await on(p) === 'Sign out', await on(p)); await p.keyboard.press('Enter'); ok('chosen once, and closed', await shut(p) && JSON.stringify(await log(p, 'did')) === '["out"]')
      for (let i = 0; i < 5; i++) await button(p).click({ force: true, delay: 0 }).catch(() => {}); await settle(p, 900); s = await button(p).getAttribute('aria-expanded'); ok('pressed five times quickly: open or shut, and says which', (s === 'true') === await menu(p).isVisible().catch(() => false), s)
      if (s === 'true') await p.keyboard.press('Escape'); await settle(p, 600)
      await button(p).click(); await settle(p, 500); await p.mouse.click(600, 600); ok('a press outside closes', await shut(p)); await p.done()
    },
    async (s, n) => {
      let p = await open('user-menu/Empty', { nogl: true }); await button(p, 'Account').click(); await settle(p, 500); ok('nobody: a figure, and no head', await menu(p).isVisible() && await menu(p).getByRole('separator').count() === 0 && !(await menu(p).getByRole('group').getAttribute('aria-labelledby'))); await p.done()
      p = await open('user-menu/Bare', { nogl: true }); await button(p).click(); await settle(p, 500); ok('without items: only who it is', await menu(p).getByText('ana@example.com').isVisible() && await menu(p).getByRole('separator').count() === 0); await p.done()
      p = await open('user-menu/Kinds', { nogl: true, quiet: true })
      ok('an email alone, a name alone, a status, neither', (await Promise.all(['Account: only@example.com', 'Konto: Only Name, busy', 'Account', 'Account: მარიამ'].map((n) => button(p, n).count()))).join() === '1,1,1,1', await p.evaluate(() => [...document.querySelectorAll('button')].map((b) => b.getAttribute('aria-label')).join(' | ')))
      ok('off', (await p.locator('button:disabled').count()) === 2); await p.locator('button').nth(3).click({ force: true }); await p.locator('button').nth(4).click({ force: true }); await settle(p, 400); ok('off: it does not open', await menu(p).count() === 0 || !(await menu(p).first().isVisible()))
      await p.done()
      p = await open('user-menu/Plain', { nogl: true }); ok('plain: a button, with no glass of its own', await p.locator('button canvas, button[data-glass-host]').count() === 0); await button(p).click(); await settle(p, 500); ok('and it opens', await menu(p).isVisible()); await p.keyboard.press('Escape'); await shut(p); ok('focus back', await p.evaluate(() => document.activeElement.tagName) === 'BUTTON'); await p.done()
      p = await open('user-menu/Trigger', { nogl: true }); await p.getByText('My row').click(); await settle(p, 500); ok('a control of yours opens it', await menu(p).isVisible()); await p.keyboard.press('Escape'); await shut(p); ok('and has the focus back', await on(p) === 'My row'); await p.done()
      p = await open('user-menu/Own', { nogl: true }); await button(p).click(); ok('what is yours arrives', await p.evaluate(() => window.button?.id === 'mine' && window.button.dataset.mine === '' && window.clicks?.length === 1)); await p.done()
      p = await open('user-menu/InForm', { nogl: true }); await button(p).first().click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 500); await button(p).last().click(); await settle(p, 300); ok('it sends no form', (await log(p, 'sent')).length === 0); await p.done()
    },
    async (s, n) => {
      let p = await open('user-menu/Accounts', { nogl: true }); await button(p).click(); await settle(p, 500)
      ok('the one signed in is marked', await p.getByRole('menuitemradio', { checked: true }).count() === 1 && (await p.getByRole('menuitemradio', { checked: true }).textContent()).includes('ana@example.com'))
      ok('two of one name are told apart', await p.getByRole('menuitemradio', { name: /ana@work.example/ }).count() === 1)
      await p.keyboard.press('Home'); await p.keyboard.press('c'); ok('letters find an account by its name, not its initials', (await on(p)).includes('Club'), await on(p))
      await p.getByRole('menuitemradio', { name: /ana@work.example/ }).click(); ok('chosen: it closes, once', await shut(p) && JSON.stringify(await log(p, 'went')) === '["b"]', JSON.stringify(await log(p, 'went')))
      await p.locator('button').click(); await settle(p, 500); await p.getByRole('menuitemradio', { name: /^Club/ }).click(); await shut(p); await p.locator('button').click(); await settle(p, 500); ok('refused: the old one stays marked', (await p.getByRole('menuitemradio', { checked: true }).textContent()).includes('ana@work.example')); await p.keyboard.press('Escape'); await shut(p)
      await p.evaluate(() => many(63)); await p.setViewportSize({ width: 320, height: 420 }); await p.locator('button').click(); await settle(p, 600)
      s = await p.evaluate(() => { const m = document.querySelector('[role=menu]').getBoundingClientRect(), l = document.querySelector('[data-glass-list]'); return { left: m.left, right: m.right, top: m.top, bottom: m.bottom, scrolls: l.scrollHeight > l.clientHeight, wide: document.documentElement.scrollWidth, out: l.scrollWidth - l.clientWidth } })
      ok('sixty on a small phone, one with a very long name: inside the window, it scrolls', s.left >= 0 && s.right <= 320 && s.top >= 0 && s.bottom <= 420 && s.scrolls && s.wide <= 320 && s.out <= 0, JSON.stringify(s))
      const off = p.getByRole('menuitemradio', { name: /^Person 1 / }); n = (await log(p, 'went')).length; await off.click({ force: true }); await settle(p, 300); ok('an account that is off is not chosen', await off.getAttribute('aria-disabled') === 'true' && (await log(p, 'went')).length === n && await menu(p).isVisible())
      await p.keyboard.press('End'); ok('End is the last item', await on(p) === 'Sign out'); await p.evaluate(() => many(0)); await settle(p, 300); ok('emptied while it is open', await menu(p).isVisible() && await p.getByRole('menuitemradio').count() === 0); await p.done()
    },
    async (s, n) => {
      let p = await open('user-menu/Leaving', { nogl: true }); await button(p).click(); await settle(p, 500); await p.getByText('Sign out').click(); ok('signed out from in it: closed, the button says nobody', await shut(p) && await button(p, 'Account').count() === 1); ok('the focus is not lost', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Account')
      await p.evaluate(() => user({ name: 'Kofi Mensah' })); await settle(p, 100); await button(p, 'Account: Kofi Mensah').click(); await settle(p, 100); await p.evaluate(() => user({ name: 'Yuki Tanaka' })); await settle(p, 400); ok('another user while it is open', await menu(p).getByText('Yuki Tanaka').isVisible()); await p.evaluate(() => there(false)); await settle(p, 500); ok('gone while it is open', await menu(p).count() === 0); await p.done()
      p = await open('user-menu/Leaving', { nogl: true }); await button(p).focus(); await p.keyboard.press('Enter'); await settle(p, 500); n = await on(p); await p.evaluate(() => user(null)); await settle(p, 300); s = [n, await on(p)]; await p.evaluate(() => user({ name: 'Yuki Tanaka' })); await settle(p, 300); s.push(await on(p)); ok('the user goes and comes while it is open: the focus stays on its item', s.join() === 'Sign out,Sign out,Sign out', s.join()); await p.done()
      p = await open('user-menu/Accounts', { nogl: true }); await button(p).click(); await settle(p, 500); ok('a status is said in words', await p.getByRole('menuitemradio', { name: /Club.*in a call/ }).count() === 1)
      s = await p.evaluate(() => { const dot = document.querySelector('[aria-checked=true] .size-2').getBoundingClientRect(), line = document.querySelector('[role=separator]').getBoundingClientRect(); return [dot.right, line.right] }); ok('the dot ends where the lines do', Math.abs(s[0] - s[1]) < 1, s.join()); await p.done()
      p = await open('user-menu/InDialog', { nogl: true }); await button(p).click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 600); ok('in a dialog Escape closes the menu alone', (await log(p, 'dialog')).length === 0 && await button(p).isVisible()); await p.keyboard.press('Escape'); await settle(p, 600); ok('and the next the dialog', JSON.stringify(await log(p, 'dialog')) === '[false]'); await p.done()
      for (const [d, width] of [['Long', 320], ['Long', 900]]) { p = await open(`user-menu/${d}`, { nogl: true, width }); s = await p.evaluate(() => { const b = document.querySelector('button').getBoundingClientRect(); return { right: b.right, high: b.height, wide: document.documentElement.scrollWidth } }); await p.locator('button').click(); await settle(p, 500); const m = await menu(p).boundingBox(); n = await p.evaluate(() => { const b = document.querySelector('button').getBoundingClientRect(), a = document.querySelector('button [data-glass-avatar]').getBoundingClientRect(); return [a.left - b.left, a.top - b.top, b.bottom - a.bottom] }); ok('the picture stands as far from the start as from above', n.every((x) => Math.abs(x - n[0]) < 0.6), n.join()); ok(`a very long name at ${width} px is cut`, s.right <= width && s.high === 40 && s.wide <= width && m.x >= 0 && m.x + m.width <= width && m.width <= 320, JSON.stringify([s, m])); await p.done() }
      p = await open('user-menu/Basic', { nogl: true, touch: true, width: 390, dir: 'rtl', reduced: true }); await button(p).tap(); await settle(p, 400); s = await menu(p).boundingBox(); ok('a finger, right to left, less motion', s.x >= 0 && s.x + s.width <= 390, JSON.stringify(s)); await p.getByText('Settings').tap(); ok('a tap chooses', await shut(p) && (await log(p, 'did')).join() === 'settings'); await p.done()
      // With its glass: the button's own rim is what opens
      p = await open('user-menu/Basic', { width: 500, height: 500 }); await button(p).click(); await settle(p, 1500); ok('with glass: open, and its words there', await menu(p).isVisible() && +(await menu(p).evaluate((m) => getComputedStyle(m.querySelector('[data-glass-list]')).opacity)) === 1); await p.keyboard.press('Escape'); await settle(p, 1500); ok('and back in the button', await button(p).evaluate((b) => getComputedStyle(b.querySelector('[data-glass-avatar]')).opacity === '1')); await p.done()
    },
  ]
  await Promise.all([0, 1, 2].map(async () => { for (let part; (part = parts.shift()); ) await part() }))
}
