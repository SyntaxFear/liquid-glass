module.exports = async ({ open, ok, settle }) => {
  const S = 'notification-center/'
  const said = (p) => p.evaluate(() => window.said ?? [])
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-notification]:not([inert])')].map((e) => e.dataset.glassNotification).join(''))
  const groups = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-notification-group]:not([inert])')].map((e) => e.dataset.glassNotificationGroup).join())
  const more = (p, id) => p.locator(`[data-glass-notification="${id}"] [data-glass-item-more]`)
  /** The button that clears everything. */
  const top = (p) => p.locator('[data-glass-notifications] h2 ~ button')
  const nothing = (p) => p.getByText('No notifications').evaluateAll((all) => all.some((e) => !e.closest('[inert]') && e.getBoundingClientRect().height > 0))
  const pick = async (p, id, what) => { await more(p, id).click(); await p.getByRole('menuitem', { name: what, exact: true }).click() }
  const focus = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'body' : (e.closest('[data-glass-notification]')?.dataset.glassNotification ?? e.getAttribute('role') ?? e.textContent) })
  /** The height of the whole on every frame of a second. */
  const film = (p) => p.evaluate(() => { const e = document.querySelector('[data-glass-notifications]'); window.film = []; const t = performance.now(); const step = () => { window.film.push(e.offsetHeight); if (performance.now() - t < 900) requestAnimationFrame(step) }; step() })
  const seen = async (p) => { await settle(p, 1000); return p.evaluate(() => window.film) }

  const basic = async () => {
    const p = await open(S + 'Basic', { nogl: true })
    ok('in groups, in the order of the newest of each', (await groups(p)) === 'Mail,Days,Code' && (await rows(p)) === 'abcf', [await groups(p), await rows(p)])
    ok('named by its heading, with how many are unread', (await p.getByRole('region', { name: 'Notifications', exact: true }).count()) === 1 && (await p.getByText('3 unread', { exact: true }).count()) === 1)
    ok('a group is named, and a row says that it is unread', (await p.getByRole('group', { name: 'Mail' }).count()) === 1 && (await p.locator('[data-glass-notification=a]').getByText('Unread').count()) === 1 && !(await p.locator('[data-glass-notification=f]').getByText('Unread').count()))
    await film(p); await p.getByRole('button', { name: '2 more' }).click()
    let f = await seen(p); ok('unfolds, on the way and not at once', new Set(f).size > 2 && f.at(-1) > f[0] && (await rows(p)) === 'abdecf', [f[0], f.at(-1), new Set(f).size])
    ok('the button says so', (await p.getByRole('button', { name: 'Show less' }).getAttribute('aria-expanded')) === 'true')
    await film(p); await p.getByRole('button', { name: 'Show less' }).click(); f = await seen(p)
    ok('folds: its rows are there until it has', new Set(f).size > 2 && f.at(-1) < f[0] && (await rows(p)) === 'abcf' && (await p.locator('[data-glass-notification]').count()) === 4, new Set(f).size)
    for (let i = 0; i < 5; i++) await p.locator('[aria-expanded][aria-describedby]').first().click({ delay: 5 }); await settle(p, 700); ok('five quick presses: open', (await rows(p)) === 'abdecf' && (await p.locator('[data-folded]').count()) === 0, await p.locator('[data-folded]').count())
    await pick(p, 'a', 'Mark as read'); await settle(p, 400); ok('read, told once, and nothing moves', (await said(p)).join() === 'ab*c*def' && (await p.getByText('2 unread').count()) === 1 && (await rows(p)) === 'abdecf', await said(p))
    await pick(p, 'a', 'Mark as unread'); await settle(p, 300); ok('and unread', (await said(p)).at(-1) === 'a*b*c*def')
    const s = await p.evaluate(() => [...document.querySelectorAll('[data-glass-notification]')].map((e) => getComputedStyle(e.querySelector('[id$="-title"]')).fontSize + getComputedStyle(e.querySelector('time') ?? document.querySelector('time')).fontSize)); ok('sizes of the type', s.every((x) => x === '15px13px'), s)
    await p.done()
  }
  const clears = async () => {
    const p = await open(S + 'Kept', { nogl: true })
    await film(p); await pick(p, 'a', 'Clear'); const f = await seen(p)
    ok('one is cleared: the next of its group comes up in its place', (await rows(p)) === 'bdcf' && (await said(p)).join() === 'b*c*def', [await rows(p), await said(p)])
    ok('and the pane does not jump', Math.max(...f) - f[0] <= 24 && Math.abs(f.at(-1) - f[0]) < 2, [Math.min(...f), Math.max(...f), f[0]])
    ok('the focus is on the row in its place', (await focus(p)) === 'b', await focus(p))
    await pick(p, 'c', 'Clear'); await settle(p, 700); ok('the last of a group takes the group along', (await groups(p)) === 'Mail,Code' && (await p.locator('[data-glass-notification-group]').count()) === 2)
    ok('and hands the focus on', (await focus(p)) === 'f', await focus(p))
    await film(p); await p.getByRole('button', { name: 'Clear Mail' }).click(); const g = await seen(p); ok('a group folds as one', new Set(g).size > 2 && (await rows(p)) === 'f' && (await said(p)).at(-1) === 'f', new Set(g).size)
    ok('the focus goes to the next group', (await focus(p)) === 'f', await focus(p))
    await film(p); await top(p).click(); const h = await seen(p); ok('all of it: what is empty says so', (await rows(p)) === '' && (await nothing(p)) && (await said(p)).at(-1) === '' && new Set(h).size > 2, new Set(h).size)
    ok('the focus stays with it', (await focus(p)) === 'group'); ok('nothing to clear any more', await top(p).evaluate((e) => !!e.closest('[inert]')))
    await p.evaluate(() => window.put([{ id: 'n', title: 'New', group: 'Mail' }])); await settle(p, 600); ok('and it fills again', (await rows(p)) === 'n' && !(await nothing(p)))
    await p.done()
  }
  const comes = async () => {
    const p = await open(S + 'Kept', { nogl: true }); await p.mouse.move(990, 750)
    await film(p); await p.evaluate(() => window.put((now) => [{ id: 'x', title: 'X', description: 'd', group: 'Days' }, ...now])); let f = await seen(p)
    ok('news makes room for itself, and its group goes to the top', new Set(f).size > 2 && (await groups(p)) === 'Days,Mail,Code' && (await rows(p)) === 'xcabf', [await groups(p), await rows(p)])
    await p.evaluate(() => { window.moved = 0; const own = Element.prototype.animate; Element.prototype.animate = function (...a) { if (this.dataset.glassNotificationGroup) window.moved++; return own.apply(this, a) } })
    await more(p, 'f').click(); await settle(p, 300)
    await p.evaluate(() => window.put((now) => [{ id: 'y', title: 'Y', group: 'Code' }, { id: 'q', title: 'Q', group: 'Fresh' }, ...now])); await settle(p, 600)
    ok('while somebody is at it the groups keep their places, a new one comes on top, and the menu stays', (await groups(p)) === 'Fresh,Days,Mail,Code' && (await p.getByRole('menu').count()) === 1, [await groups(p), await p.getByRole('menu').count()])
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('Escape'); await settle(p, 500); ok('the focus is still there', (await focus(p)) === 'f', await focus(p))
    await p.mouse.move(990, 750); await p.evaluate(() => document.activeElement.blur()); await settle(p, 500); ok('left alone, the newest is first, on its way there', (await groups(p)).startsWith('Code,Fresh') && (await p.evaluate(() => window.moved)) > 1, [await groups(p), await p.evaluate(() => window.moved)])
    await p.evaluate(() => window.put((now) => now.slice(-2))); await settle(p, 700); ok('most of it gone at once', (await rows(p)) === 'ef' && (await p.locator('[data-glass-notification]').count()) === 2, await rows(p))
    for (let i = 0; i < 12; i++) await p.evaluate((n) => window.put((now) => (n % 3 ? [{ id: 'r' + n, title: 'R', group: 'Mail' }, ...now] : now.slice(1))), i); await settle(p, 800)
    ok('twelve changes in a row end right', await p.evaluate(() => { const want = window.items.filter((i) => i.group === 'Mail').slice(0, 2).map((i) => i.id).join(); return want === [...document.querySelectorAll('[data-glass-notification-group=Mail] [data-glass-notification]')].map((e) => e.dataset.glassNotification).join() }) && !(await p.locator('[data-glass-notification][inert]').count()))
    await p.done()
    const q = await open(S + 'AtOnce', { nogl: true }); await q.getByText('Go').click(); ok('there with its first news in one update: no motion', (await q.locator('[data-folded]').count()) === 0 && (await rows(q)) === 'nacf', [await rows(q), await q.locator('[data-folded]').count()]); await q.done()
  }
  const refuse = async () => {
    const p = await open(S + 'Refusing', { nogl: true }); await pick(p, 'a', 'Clear'); await settle(p, 700); await p.getByRole('button', { name: 'Clear Mail' }).click(); await top(p).click(); await settle(p, 600)
    ok('refused: all of it stays, whole', (await rows(p)) === 'abcf' && (await said(p)).join() === 'b*c*def,c*f,' && (await p.locator('[data-glass-notification][data-folded]').count()) === 0, [await rows(p), await said(p)])
    await p.done()
    const q = await open(S + 'Late', { nogl: true }); await pick(q, 'a', 'Clear'); await settle(q, 1500); ok('an answer that comes late', (await rows(q)) === 'bdcf' && (await q.locator('[data-glass-notification]').count()) === 4, await rows(q)); await q.done()
    const t = await open(S + 'Twice', { nogl: true }); ok('two of one id are one, an empty one and an empty title are no fault', (await rows(t)) === 'ab' && (await t.locator('[data-glass-notification]').count()) === 3); await t.done()
  }
  const press = async () => {
    const p = await open(S + 'Pressed', { nogl: true }); const row = (id) => p.locator(`[data-glass-notification=${id}] [data-glass-item-press]`)
    await row('a').click(); ok('pressed: chosen, and read', (await said(p)).join() === 'chosen a,ab*c*d*e*', await said(p)); await row('a').click(); ok('again: nothing more to tell', (await said(p)).at(-1) === 'chosen a')
    await row('b').click(); ok('a link leads there', p.url().endsWith('#b')); await row('c').click(); ok('and one that is prevented does not', p.url().endsWith('#b') && (await said(p)).includes('kept c'))
    await p.getByRole('button', { name: 'Answer' }).click(); ok('its own button is not a press on it', (await said(p)).at(-1) === 'answer', await said(p)); ok('nothing to press where nothing happens', (await row('e').count()) === 0)
    await row('d').focus(); await p.keyboard.press('Enter'); ok('Enter', (await said(p)).includes('chosen d')); await p.done()
    const f = await open(S + 'InForm', { nogl: true }); await f.getByRole('button', { name: '2 more' }).click(); await pick(f, 'a', 'Clear'); await settle(f, 400); await f.getByRole('button', { name: 'Clear Mail' }).click(); await top(f).click(); ok('nothing in it sends a form', !(await said(f)).length, await said(f)); await f.done()
  }
  const times = async () => {
    const p = await open(S + 'Times', { nogl: true }); const all = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-glass-notification]')].map((e) => [e.dataset.glassNotification, e.querySelector('time')?.textContent ?? null])))
    ok('times', all.now === 'now' && all.minutes === '5m ago' && /^in 1[01]m/.test(all.soon) && /3h ago|yesterday/.test(all.hours) && all.yesterday === 'yesterday' && /^\w{3}$/.test(all.week) && /^\w{3} \d+$|, \d{4}$/.test(all.date) && /May 12, 2019/.test(all.year) && all.wrong === null && all.none === null && /19(69|70)/.test(all.nought), all)
    ok('for a machine too', await p.evaluate(() => [...document.querySelectorAll('time')].every((e) => !Number.isNaN(Date.parse(e.dateTime))))); await p.done()
    const q = await open(S + 'Own'); const own = await q.evaluate(() => { const e = document.querySelector('#own'), s = getComputedStyle(e); return { w: e.offsetWidth, h: e.offsetHeight, r: s.borderRadius, mine: e.dataset.mine, text: e.innerText } })
    ok('width, height, corners, id, data and ref of yours', own.w === 384 && own.h === 320 && own.r === '10px' && own.mine === 'own' && (await said(q)).includes('own'), JSON.stringify({ ...own, text: 0 })); ok('its words and its times in your language', /Neues/.test(own.text) && /3 ungelesen/.test(own.text) && /3 weitere/.test(own.text) && /vor 2/.test(own.text), own.text)
    await q.getByRole('button', { name: 'Mail leeren' }).click(); ok('your handlers run beside ours', (await said(q)).includes('focus') && (await said(q)).includes('enter')); await top(q).click(); await settle(q, 400); ok('your own words for nothing', await q.getByText('Nichts').isVisible()); await q.done()
    const r = await open(S + 'Wide', { nogl: true, width: 800 }); const wide = await r.evaluate(() => [...document.querySelectorAll('[data-glass-notifications]')].map((e) => e.offsetWidth)); ok('w-full, w-fit, max-w, bare', wide[0] > 700 && wide[1] > 180 && wide[1] < 700 && wide[2] === 240 && wide[3] === wide[0], wide); await r.done()
  }
  const bell = async () => {
    const p = await open(S + 'InBell', { nogl: true }); const b = p.getByRole('button', { name: 'Notifications, 4 unread' })
    ok('counts, and says so', (await b.innerText()).includes('4') && (await p.getByRole('button', { name: 'None', exact: true }).count()) === 1 && (await p.getByRole('button', { name: 'Crowd, 120 unread' }).innerText()).includes('99+'))
    ok('the count is on the corner and leaves the bell to be seen', await p.evaluate(() => [...document.querySelectorAll('button[aria-haspopup] [class*=contain-layout]')].every((e) => { const b = e.getBoundingClientRect(), o = e.closest('button').getBoundingClientRect(); return b.left > o.left + o.width / 2 && b.top < o.top && b.right > o.right }))); ok('32, 40 and 48 px, round', (await p.evaluate(() => [...document.querySelectorAll('button[aria-haspopup]')].map((e) => `${e.offsetWidth}x${e.offsetHeight}`).join())) === '40x40,40x40,48x48,32x32')
    await b.focus(); await p.keyboard.press('Enter'); await settle(p, 500); const d = p.getByRole('dialog', { name: 'Notifications' }); ok('opens; Enter again would not clear', (await d.isVisible()) && (await focus(p)) === 'dialog', await focus(p))
    ok('one name, one region', (await d.getByRole('region').count()) === 1)
    await pick(p, 'z', 'Clear'); await settle(p, 500); ok('one can be cleared in it, and it stays', (await d.isVisible()) && (await said(p)).join() === 'open,a*b*c*def', await said(p))
    await p.keyboard.press('Escape'); await settle(p, 500); ok('closed: what was seen is read, the focus is back', (await said(p)).slice(2).join() === 'shut,abcdef' && (await focus(p)) !== 'body' && (await p.getByRole('button', { name: 'Notifications', exact: true }).count()) === 1, await said(p))
    await p.getByRole('button', { name: 'Small, 3 unread' }).click(); await settle(p, 300); await p.keyboard.press('Escape'); await settle(p, 500); ok('unless you say no', (await p.getByRole('button', { name: 'Small, 3 unread' }).count()) === 1); await p.done()
    const q = await open(S + 'InBell', { nogl: true }); await q.getByRole('button', { name: 'Notifications, 4 unread' }).click(); await settle(q, 400); await q.locator('[data-glass-notification=z] [data-glass-item-press]').click(); await settle(q, 500); ok('one is chosen: it closes', (await said(q)).includes('chosen') && (await said(q)).filter((s) => s === 'shut').length === 1 && !(await q.getByRole('dialog').count()), await said(q)); await q.done()
    const k = await open(S + 'BellKept', { nogl: true }); await k.evaluate(() => window.show(true)); await settle(k, 500); ok('opened by you', await k.getByRole('dialog').isVisible()); await k.evaluate(() => window.show(false)); await settle(k, 500); ok('shut by you: read too', (await said(k)).join() === 'abcdef', await said(k)); await k.done()
    const n = await open(S + 'InBell', { nogl: true, width: 320, height: 480 }); await n.getByRole('button', { name: 'Crowd, 120 unread' }).click(); await settle(n, 500); ok('on a small screen it is in it, and scrolls', await n.evaluate(() => { const r = document.querySelector('[role=dialog]').getBoundingClientRect(); return r.left >= 0 && r.right <= 320 && r.top >= 0 && r.bottom <= 480 && document.documentElement.scrollWidth <= 320 }), await n.evaluate(() => JSON.stringify(document.querySelector('[role=dialog]').getBoundingClientRect()))); await n.done()
  }
  const inBar = async () => {
    const p = await open(S + 'InBar', {}); await settle(p, 400)
    ok('in a bar that is glass the bell has none of its own', (await p.evaluate(() => [...document.querySelectorAll('button[aria-haspopup=dialog]')].filter((b) => /sm|md|lg/.test(b.getAttribute('aria-label'))).every((b) => getComputedStyle(b).borderTopWidth === '0px' && ![...b.querySelectorAll('canvas')].some((c) => c.getBoundingClientRect().width > 0 && getComputedStyle(c).opacity !== '0')))))
    for (const [size, px] of [['sm', 32], ['md', 40], ['lg', 48]]) {
      const b = p.getByRole('button', { name: new RegExp('^' + size) }); const r = await b.boundingBox(); ok(`${size} is ${px} px`, r.width === px && r.height === px, JSON.stringify(r)); const i = (await b.locator('svg').first().boundingBox()).width; ok(`${size}: its bell is ${px / 2} px`, i === px / 2, i)
      await b.click(); await settle(p, 900); const d = p.getByRole('dialog', { name: size })
      ok(`${size}: opens, and its pane has glass`, await d.evaluate((e) => e.closest('[data-glass-popup]').hasAttribute('data-glass-ready') || [...e.closest('[data-glass-popup]').querySelectorAll('canvas')].some((c) => c.width > 100)))
      await p.keyboard.press('Escape'); await settle(p, 700); ok(`${size}: shut, the focus is back`, (await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? '')).startsWith(size) && !(await d.isVisible()))
    }
    await p.done()
  }
  const toasts = async () => {
    const p = await open(S + 'Toasts', { nogl: true }); const all = () => p.evaluate(() => window.items.map((i) => `${i.title}${i.read ? '' : '*'}`).join())
    await p.evaluate(() => { toast('One', { id: 'one', description: 'first' }); toast.error('Two', { id: 'two', data: { group: 'Disk' } }); toast('Quiet') }); await settle(p, 400)
    ok('what the toaster says is kept, newest first, with what you add', (await all()) === 'Two*,One*' && await p.evaluate(() => window.items[0].type === 'error' && window.items[0].group === 'Disk' && window.items[1].type === undefined), await all())
    await p.evaluate(() => toast.update('one', { title: 'One more', description: 'then' })); await settle(p, 200); ok('one that is updated is updated here', (await all()) === 'Two*,One more*', await all())
    await p.evaluate(() => { window.done = null; toast.promise(new Promise((yes) => (window.done = yes)), { loading: 'Saving', success: 'Saved' }, { id: 'save' }) }); await settle(p, 200); ok('one at work waits', !(await all()).includes('Sav')); await p.evaluate(() => window.done()); await settle(p, 200); ok('and comes once it is done', (await all()).startsWith('Saved*'), await all())
    const on = () => p.evaluate(() => toast.toasts().map((t) => t.id).join())
    await pick(p, 'one', 'Clear'); await settle(p, 300); ok('cleared here, it leaves the screen', !(await on()).includes('one') && (await on()).includes('two'), await on())
    await p.evaluate(() => toast.update('one', 'Again')); await settle(p, 100); ok('and does not come back', !(await all()).includes('Again'))
    await p.evaluate(() => { const [t] = toast.toasts(); toast.dismiss(t.id); toast('Two again', { id: 'one' }) }); await settle(p, 200); ok('the same id anew is news', (await all()).startsWith('Two again*'), await all())
    await p.evaluate(() => { for (let i = 0; i < 9; i++) toast('N' + i) }); await settle(p, 400); ok('no more than the limit', (await all()) === 'N8*,N7*,N6*,N5*,N4*', await all())
    await top(p).click(); await settle(p, 500); ok('all cleared', (await all()) === '' && !(await on()).includes('N8'), [await all(), await on()]); await p.done()
  }
  const finger = async () => {
    const p = await open(S + 'Kept', { nogl: true, touch: true, width: 390 }); const cdp = await p.context().newCDPSession(p)
    const swipe = async (id, dx) => { const b = await p.locator(`[data-glass-notification=${id}]`).boundingBox(); const at = (type, i) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: b.x + b.width - 30 + dx * i, y: b.y + 20 }] }); await at('touchStart', 0); for (let i = 1; i <= 8; i++) await at('touchMove', i / 8); await at('touchEnd') }
    await p.evaluate(() => { const e = document.querySelector('[data-glass-notification=a]'), t = performance.now(); let low = 1e9; window.back = 0; const step = () => { const h = e.isConnected ? e.offsetHeight : 0; window.back = Math.max(window.back, h - low); low = Math.min(low, h); if (performance.now() - t < 1500) requestAnimationFrame(step) }; step() })
    await swipe('a', -260); await settle(p, 1100); ok('gone under the finger, it does not come back on the way', (await p.evaluate(() => window.back)) < 2, await p.evaluate(() => window.back)); ok('drawn all the way: cleared', (await rows(p)) === 'bdcf' && (await said(p)).join() === 'b*c*def', [await rows(p), await said(p)])
    await swipe('c', -260); await settle(p, 1100); ok('the last of a group too', (await groups(p)) === 'Mail,Code' && (await p.locator('[data-glass-notification-group]').count()) === 2, await groups(p))
    await swipe('b', -130); await settle(p, 500); await p.getByRole('button', { name: 'Mark as read', exact: true }).first().tap(); await settle(p, 500); ok('drawn a little: read from there', (await said(p)).at(-1) === 'bdef', await said(p)); await p.done()
  }
  const still = async () => {
    const p = await open(S + 'Kept', { nogl: true, reduced: true }); await p.getByRole('button', { name: '2 more' }).click(); await settle(p, 400); await p.getByRole('button', { name: 'Clear Mail' }).click(); await settle(p, 500); ok('without motion it ends the same', (await rows(p)) === 'cf' && (await p.locator('[data-glass-notification]').count()) === 2); await p.done()
    const c = async (p) => p.evaluate(() => { let bad = []; for (const e of document.querySelectorAll('[data-glass-notification] *')) if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display === 'block' && !/truncate|sr-only/.test(e.className)) bad.push(e.className.slice?.(0, 60)); return { page: document.documentElement.scrollWidth, bad } })
    for (const [scene, width] of [['Long', 390], ['Long', 320], ['Many', 500], ['Basic', 320]]) { const q = await open(S + scene, { nogl: true, width }); const most = q.locator('[aria-expanded][aria-describedby]').first(); if (await most.count()) await most.click(); let wide = 0; for (let i = 0; i < 5; i++) { await settle(q, 60); wide = Math.max(wide, (await c(q)).page) } const m = await c(q); ok(`${scene} at ${width}: nothing stands out, also on the way`, wide <= width && !m.bad.length, m); await q.done() }
  }
  const glass = async () => {
    const p = await open(S + 'Basic', { wait: 1800 }); ok('one pane, and no glass in a row', (await p.evaluate(() => document.querySelectorAll('[data-glass-notifications] canvas').length)) === 1)
    ok('the marks have their colour on the glass', await p.evaluate(() => { const c = (id) => getComputedStyle(document.querySelector(`[data-glass-notification=${id}] svg`)).color; const own = getComputedStyle(document.querySelector('[data-glass-notifications]')).color; return document.querySelector('[data-glass-tone]') && c('f') !== own }))
    await p.getByRole('button', { name: '2 more' }).click(); await settle(p, 900); const m = await p.evaluate(() => { const h = document.querySelector('[data-glass-notifications]'), c = h.querySelector('canvas'); const a = h.getBoundingClientRect(), b = c.getBoundingClientRect(); return [a.bottom, b.bottom] }); ok('the glass goes along', m[1] >= m[0], m); await p.done()
  }
  const soon = async () => {
    const p = await open(S + 'Soon', { nogl: true })
    await p.evaluate(() => { const b = (n) => document.querySelector(`[aria-label="Clear ${n}"]`); b('Mail').click(); return new Promise((r) => setTimeout(() => { b('Days').click(); r() }, 30)) })
    await settle(p, 600); ok('80 ms late, two groups cleared one after the other: both go', (await rows(p)) === 'fg' && (await said(p)).at(-1) === 'fg*' && (await p.evaluate(() => window.items.length)) === 2, [await rows(p), await said(p)])
    await p.getByRole('button', { name: /^Notifications/ }).click(); await settle(p, 500); const pane = '[data-glass-popup] [data-glass-notification=f]'
    await p.locator(`${pane} [data-glass-item-more]`).click(); await p.getByRole('menuitem', { name: 'Clear', exact: true }).click(); await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement.blur()); await settle(p, 200); await p.keyboard.press('Escape'); await settle(p, 700)
    ok('one cleared in the bell stays cleared as it shuts', (await p.evaluate(() => window.items.map((i) => i.id + !!i.read).join())) === 'gtrue', await said(p)); await p.done()
  }
  const drawn = async () => {
    const p = await open(S + 'Drawn', { nogl: true })
    const where = () => p.evaluate(() => JSON.stringify([...document.querySelectorAll('[data-glass-notifications] *, button[aria-label^=Notifications] *')].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round) })))
    await p.mouse.move(990, 750); await settle(p, 200); const was = await where()
    const moved = await p.evaluate(async (was) => { let n = 0; for (let i = 0; i < 40; i++) { if (i % 4 === 0) window.again(); await new Promise(requestAnimationFrame); const now = JSON.stringify([...document.querySelectorAll('[data-glass-notifications] *, button[aria-label^=Notifications] *')].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round) })); if (now !== was) n++ } return n }, was)
    await settle(p, 500); ok('all of it made anew by the page: nothing moves', moved === 0 && (await where()) === was, moved)
    await more(p, 'a').first().click(); await settle(p, 300); await p.evaluate(() => { window.tick = setInterval(window.again, 40) }); await settle(p, 400)
    ok('its menu stays, and what is chosen there is done', (await p.getByRole('menu').count()) === 1); await p.getByRole('menuitem', { name: 'Clear', exact: true }).click(); await settle(p, 900)
    ok('cleared once, and the rest whole', (await rows(p)) === 'bdcf' && (await p.locator('[data-glass-notification]').count()) === 4 && (await said(p)).join() === 'b*c*def', [await rows(p), await said(p)]); await p.done()
  }
  await Promise.all([basic(), clears(), comes()]); await Promise.all([refuse(), press(), times()]); await Promise.all([bell(), toasts(), finger()]); await Promise.all([still(), glass()]); await Promise.all([soon(), drawn(), inBar()])
}
