module.exports = async ({ open, ok, settle }) => {
  const near = (a, b, d = 1) => Math.abs(a - b) <= d
  const G = '[data-glass-skip][role=group]', B = `${G} button[data-glass-host]`
  const boxes = (p) => p.evaluate((q) => [...document.querySelectorAll(q)].map((e) => { const r = e.getBoundingClientRect(); return { x: r.left, w: r.width, h: r.height, m: r.left + r.width / 2, r: r.right } }), B)
  const pane = (p) => p.locator('[role=dialog]')
  const focus = (p) => p.evaluate(() => { const e = document.activeElement; return e.getAttribute('aria-label') ?? e.textContent })
  const said = (p) => p.evaluate(() => window.said ?? [])
  const rest = async (p) => { let was = ''; for (let i = 0; i < 40; i++) { const now = JSON.stringify(await boxes(p)); if (now === was) break; was = now; await settle(p, 150) } }
  const put = (p, src) => p.evaluate((s) => window.put(eval(`(${s})`)), src)

  const press = async () => {
    const p = await open('dynamic-island/Basic', { nogl: true })
    const at = await boxes(p)
    ok('a pill as wide as its words, a round droplet beside it, in the middle', at.length === 2 && at[0].h === 40 && at[1].w === 40 && near(at[1].x - at[0].r, 8) && near((at[0].x + at[1].r) / 2, 500), JSON.stringify(at))
    const names = await p.locator(B).evaluateAll((a) => a.map((e) => e.textContent).join())
    ok('both have a name', names === 'Pasta timer4:32,Now playing', names)
    await p.locator(B).first().click(); await settle(p, 600)
    ok('a press opens its story, and the droplet steps aside', (await pane(p).textContent()).includes('Pasta is ready') && (await p.locator(B).nth(1).evaluate((e) => !!e.closest('[inert]'))))
    ok('the pane has its name', (await pane(p).getAttribute('aria-label')) === 'Pasta timer')
    await p.keyboard.press('Escape'); await settle(p, 500)
    ok('Escape shuts it and the focus is back', (await pane(p).count()) === 0 && (await focus(p)).startsWith('Pasta'), await focus(p))
    await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await settle(p, 500)
    ok('the keyboard opens the droplet, and the focus goes in', (await focus(p)) === 'Pause', await focus(p))
    await p.mouse.click(20, 700); await settle(p, 500)
    ok('a press outside shuts it', (await pane(p).count()) === 0)
    for (let i = 0; i < 5; i++) { await p.locator(B).first().click({ force: true }); await settle(p, 40) }
    await settle(p, 700); ok('pressed five times quickly: open or shut, never two', (await pane(p).count()) <= 1 && !p.errs.length)
    await p.done()
    const t = await open('dynamic-island/Basic', { nogl: true, touch: true, width: 390 }); await t.locator(B).first().tap(); await settle(t, 600); ok('a finger opens it', (await pane(t).count()) === 1); await t.done()
    const d = await open('dynamic-island/Basic', { nogl: true, in: 'Dialog' }); await d.locator(B).first().click(); await settle(d, 500); await d.keyboard.press('Escape'); await settle(d, 500)
    ok('in a dialog Escape shuts the story alone', (await d.getByRole('dialog', { name: 'Title' }).count()) === 1 && (await d.getByRole('dialog', { name: 'Pasta timer' }).count()) === 0); await d.done()
  }
  const comes = async () => {
    const p = await open('dynamic-island/Changing')
    const one = (await boxes(p))[0]
    ok('nothing is read out for what was there', (await p.locator('[role=status]').textContent()) === '')
    await put(p, '[timer, song]'); await rest(p); const two = await boxes(p)
    ok('a second buds off to the end, and both stand in the middle', two.length === 2 && near(two[1].x - two[0].r, 8) && near((two[0].x + two[1].r) / 2, one.m, 1), JSON.stringify(two))
    ok('it is read out', (await p.locator('[role=status]').textContent()) === 'Now playing')
    await p.locator(B).nth(1).focus(); await put(p, '[timer]'); await rest(p); await settle(p, 300)
    ok('it melts back in, and its focus goes to the pill', (await p.locator(B).count()) === 1 && (await focus(p)).startsWith('Pasta'), await focus(p))
    await put(p, `[make('long', 'Side B, third song, in the kitchen')]`)
    const seen = []; for (let i = 0; i < 12; i++) { seen.push((await boxes(p))[0].w); await settle(p, 30) }
    await rest(p); const wide = (await boxes(p))[0]
    ok('another one: the pill goes to its width and not past it', wide.w > one.w + 60 && Math.max(...seen) <= wide.w + 0.5 && near(wide.m, one.m), `${seen.map(Math.round)} → ${wide.w}`)
    for (let i = 0; i < 6; i++) { await put(p, i % 2 ? '[timer, song]' : '[]'); await settle(p, 40) }
    await rest(p); await settle(p, 500); ok('come and gone six times in a moment: at rest as it is', (await p.locator(B).count()) === 2 && near((await boxes(p))[0].w, one.w, 1), JSON.stringify(await boxes(p)))
    await p.locator(B).first().focus(); await put(p, '[]'); await settle(p, 900)
    ok('with none there is no island, and the focus stays at its place', (await p.locator(B).count()) === 0 && (await p.evaluate((q) => document.activeElement === document.querySelector(q), G)))
    await put(p, '[song]'); await rest(p); ok('and one that comes grows in', near((await boxes(p))[0].m, one.m) && !p.errs.length)
    await p.done()
  }
  const places = async () => {
    const p = await open('dynamic-island/Changing', { nogl: true })
    await put(p, '[timer, song]'); await settle(p, 200); await p.locator(B).first().click(); await settle(p, 500)
    await put(p, `[make('call'), timer, song]`); await settle(p, 400)
    ok('a new first one does not take the place of the one that is open', (await pane(p).textContent()).includes('Pasta') && (await p.locator(B).allTextContents()).join() === 'Pasta timer4:32,About call', await p.locator(B).allTextContents())
    await p.keyboard.press('Escape'); await settle(p, 600)
    ok('once it is shut they stand in their order', (await p.locator(B).allTextContents()).join() === 'About callcall,Pasta timer', await p.locator(B).allTextContents())
    await p.locator(B).first().click(); await settle(p, 500); const before = (await said(p)).length
    await put(p, '[timer]'); await settle(p, 600)
    ok('one that ends while it is open is shut, and you are told once', (await pane(p).count()) === 0 && (await said(p)).slice(before).join() === '' && (await said(p)).length === before + 1, JSON.stringify(await said(p)))
    await put(p, `[make('call')]`); await settle(p, 500); ok('and not open when it is back', (await pane(p).count()) === 0)
    await put(p, `[{ ...make('call'), trailing: '5:01' }]`); await settle(p, 100)
    ok('words that change are there at once, and not read out', (await p.locator(B).textContent()).includes('5:01') && (await p.locator('[role=status]').textContent()) === 'About call')
    await p.done()
    const a = await open('dynamic-island/Asked', { nogl: true })
    await a.locator('input').focus(); await a.evaluate(() => window.ask('timer')); await settle(a, 600)
    ok('opened by you: the focus stays where it was', (await pane(a).count()) === 1 && (await focus(a)) === 'Elsewhere', await focus(a))
    await a.evaluate(() => window.ask('third')); await settle(a, 700)
    ok('one that waits is shown when you open it', (await pane(a).textContent()).includes('All about third'), await pane(a).allTextContents())
    await a.evaluate(() => window.ask(null)); await settle(a, 600)
    await a.locator(B).first().click(); await settle(a, 700)
    ok('a parent that answers late', (await pane(a).count()) === 1 && (await said(a)).join() === 'timer', await said(a)); await a.done()
    const r = await open('dynamic-island/Refusing', { nogl: true }); await r.locator(B).click(); await settle(r, 400); ok('a parent that refuses', (await pane(r).count()) === 0 && (await said(r)).join() === 'timer'); await r.done()
    const o = await open('dynamic-island/Opened', { nogl: true }); ok('open from the start', (await pane(o).count()) === 1); await o.done()
    const t = await open('dynamic-island/Twice', { nogl: true }); ok('two of one id are one, and an empty id is one too', (await t.locator(B).count()) === 2, await t.locator(B).count()); await t.done()
    const l = await open('dynamic-island/Long', { nogl: true, width: 320 }); const lb = await boxes(l); ok('long words are cut and both fit on 320 px', lb[0].x >= 0 && lb[1].r <= 320 && lb[0].w > 120, JSON.stringify(lb))
    await l.locator(B).first().click(); await settle(l, 500); const pb = await pane(l).boundingBox(); ok('and the pane does too', pb.x >= 0 && pb.x + pb.width <= 320 && (await l.evaluate(() => document.documentElement.scrollWidth)) <= 320, JSON.stringify(pb)); await l.done()
    const m = await open('dynamic-island/Own', { nogl: true }); const own = await m.evaluate(() => { const e = document.getElementById('mine'); return [e.title, e.offsetWidth, e.style.color, getComputedStyle(e).marginTop, e.getAttribute('aria-label')].join() }); ok('ref, id, width, style, class and name of theirs', own === 'mine,240,red,32px,Current', own); await m.locator(B).click(); await settle(m, 500); ok('and the width of the pane', near((await pane(m).boundingBox()).width, 256)); await m.done()
    const f = await open('dynamic-island/InForm', { nogl: true }); await f.locator(B).click(); await settle(f, 300); ok('in a form it sends nothing', !(await said(f)).length); await f.done()
    const n = await open('dynamic-island/Changing', { reduced: true }); await put(n, `[make('x', 'Many more words than there were'), song]`); await settle(n, 50); const q = await boxes(n); await settle(n, 500); ok('reduced motion: at once at its place', JSON.stringify(q) === JSON.stringify(await boxes(n)), JSON.stringify(q)); await n.done()
    const x = await open('dynamic-island/Basic', { nogl: true, dir: 'rtl', lang: 'ar' }); const rb = await boxes(x); ok('right to left the droplet is at the other end', near(rb[0].x - rb[1].r, 8), JSON.stringify(rb)); await x.done()
    const c = await open('dynamic-island/Basic', { nogl: true }); await c.locator(B).first().click(); await c.evaluate(() => window.mount(false)); await settle(c, 500); ok('taken away while it opens', !c.errs.length && (await pane(c).count()) === 0); await c.done()
  }
  await Promise.all([comes(), press().then(places)])
}
