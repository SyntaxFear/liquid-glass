module.exports = async ({ open, ok, settle }) => {
  const near = (a, b, d = 1) => Math.abs(a - b) <= d
  const G = '[data-glass-skip][role=group]', B = `${G} button[data-glass-host]`
  const boxes = (p) => p.evaluate((q) => [...document.querySelectorAll(q)].map((e) => { const r = e.getBoundingClientRect(); return { x: r.left, w: r.width, h: r.height, m: r.left + r.width / 2, r: r.right } }), B)
  const pane = (p) => p.locator('[role=dialog]')
  const focus = (p) => p.evaluate(() => { const e = document.activeElement; return e.getAttribute('aria-label') ?? e.textContent })
  const said = (p) => p.evaluate(() => window.said ?? [])
  const rest = async (p) => { let was = ''; for (let i = 0; i < 40; i++) { const now = JSON.stringify(await boxes(p)); if (now === was) break; was = now; await settle(p, 150) } }
  /** Waits for what is to be so, and not for a time: a busy machine takes longer. */
  const until = async (p, fn, arg) => { await p.waitForFunction(fn, arg, { timeout: 5000 }).catch(() => {}); await settle(p, 60) }
  const count = (p, n) => until(p, ([q, n]) => document.querySelectorAll(q).length === n, [B, n])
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
    await p.locator(B).first().focus(); await put(p, '[]'); await count(p, 0)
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
  const kept = async () => {
    const p = await open('dynamic-island/Changing', { nogl: true }); await put(p, '[timer, typing]'); await settle(p, 300)
    await p.locator(B).nth(1).click(); await settle(p, 500); await p.keyboard.type('Hello'); await put(p, '[typing]'); await settle(p, 500); await p.keyboard.type(' you')
    ok('the first ends while the droplet is open: what is typed in it stays, and the focus', (await p.locator('[aria-label=Words]').inputValue()) === 'Hello you' && (await focus(p)) === 'Words', await focus(p))
    ok('and no pill of what is over is seen', await p.locator(B).first().evaluate((e) => !!e.closest('[inert]') && getComputedStyle(e.closest('[inert]')).opacity === '0'))
    await p.keyboard.press('Escape'); await settle(p, 1200); const names = await p.locator(B).allTextContents()
    ok('shut, it is the pill, and has the focus', names.join() === 'Reply' && (await focus(p)) === 'Reply', [names, await focus(p)])
    await put(p, '[typing, song]'); await settle(p, 300); await p.locator(B).first().click(); await settle(p, 500); await p.keyboard.type('One'); await put(p, `[make('call'), typing]`); await settle(p, 400); ok('nor in the pill, whatever comes before it', (await p.locator('[aria-label=Words]').inputValue()) === 'One'); await p.done()
  }
  const behind = async () => {
    const p = await open('dynamic-island/Behind', { nogl: true }); await settle(p, 300); await p.evaluate(() => window.modal(true)); await settle(p, 500)
    const seen = () => p.locator(B).evaluateAll((all) => all.map((e) => { let o = 1; for (let n = e; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o }).join())
    ok('behind a dialog both stay', (await seen()) === '1,1', await seen()); await p.evaluate(() => window.modal(false)); await settle(p, 400)
    await p.locator(B).nth(1).click(); await settle(p, 500); ok('the pill still steps aside for the droplet that is open', (await seen()).startsWith('0,'), await seen()); await p.done()
    // The focus is on what it says, wherever that goes.
    const q = await open('dynamic-island/Changing', { nogl: true }); await put(q, '[song]'); await settle(q, 300); await q.locator(B).first().focus(); await q.keyboard.press('Enter'); await settle(q, 500); await put(q, '[timer, song]'); await settle(q, 300); await q.keyboard.press('Escape'); await settle(q, 1500)
    ok('another came first while it was open: shut, the focus is on the one that was', (await focus(q)) === 'Now playing', await focus(q))
    await put(q, `[make('call'), timer, song]`); await settle(q, 500); await put(q, '[song, timer]'); await settle(q, 500); await q.locator(B).first().focus(); await put(q, '[timer, song]'); await settle(q, 600)
    ok('and goes along where the two change places', (await focus(q)) === 'Now playing', await focus(q)); await q.done()
  }
  const hand = async () => {
    const p = await open('dynamic-island/Asked', { nogl: true }); const asks = async (id) => { await p.evaluate((x) => window.ask(x), id); await settle(p, 500) }
    await p.locator(B).first().click(); await settle(p, 600); await asks(null); await p.locator('input').focus(); await asks('timer'); await p.keyboard.type('abc')
    ok('opened by you after an earlier press: what is typed elsewhere stays there', (await pane(p).count()) === 1 && (await p.locator('input').inputValue()) === 'abc', await focus(p)); await asks(null); await settle(p, 300)
    await p.evaluate(() => (document.documentElement.dataset.late = 600)); await p.evaluate(() => document.activeElement.blur()); await p.locator(B).first().click(); await settle(p, 1300)
    ok('a parent that answers after 600 ms: the focus goes in', (await focus(p)) === 'Stop it', await focus(p)); await p.done()
    const r = await open('dynamic-island/Asked', { nogl: true }); await r.evaluate(() => (document.documentElement.dataset.late = 9e5)); await r.locator(B).first().click(); await settle(r, 200); await r.locator('input').focus(); await r.evaluate(() => window.ask('timer')); await settle(r, 500)
    ok('a press that was refused is forgotten', (await focus(r)) === 'Elsewhere', await focus(r)); await r.done()
  }
  const fades = async () => {
    const see = (p, n) => p.evaluate(([q, n]) => new Promise((done) => { const out = [], t0 = performance.now(); const go = () => { const a = [...document.querySelectorAll(q)].map((e) => { let o = 1; for (let n = e; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return +o.toFixed(2) }); out.push(a); const t = performance.now() - t0; const right = a.length === n && a.every((o) => o === 1); t < 300 || (t < 5000 && !right) ? setTimeout(go, 15) : done(out) }; go() }), [B, n])
    for (const o of [{ reduced: true }, { nogl: true }]) {
      // (With reduced motion a popover of the kit shuts within a few frames.)
      const name = o.nogl ? 'no WebGL2' : 'reduced motion', p = await open('dynamic-island/Changing', o); await put(p, '[timer, song]'); await settle(p, 300)
      let w = see(p, 1); await put(p, '[timer]'); let seen = await w; ok(`${name}: the droplet fades`, seen.some((a) => a[1] > 0.05 && a[1] < 0.95) && seen.at(-1).length === 1, JSON.stringify(seen.map((a) => a[1])))
      w = see(p, 0); await put(p, '[]'); seen = await w; ok(`${name}: the pill too`, seen.some((a) => a[0] > 0.05 && a[0] < 0.95) && seen.at(-1).length === 0, JSON.stringify(seen.map((a) => a[0])))
      await put(p, '[timer]'); await see(p, 1); await p.locator(B).click(); await settle(p, 500); await put(p, '[]')
      const ends = await p.evaluate(() => new Promise((done) => { const out = [], t0 = performance.now(); const go = () => { const e = document.querySelector('[role=dialog]'); out.push(!!e); const t = performance.now() - t0; t < 300 || (t < 5000 && out.at(-1)) ? setTimeout(go, 15) : done(out) }; go() }))
      await count(p, 0); ok(`${name}: an open pane closes before it is gone`, ends.filter(Boolean).length >= (o.nogl ? 5 : 1) && !ends.at(-1) && (await p.locator(B).count()) === 0, ends.filter(Boolean).length)
      await put(p, '[timer, song]'); await settle(p, 200); await put(p, '[timer]'); await settle(p, 40); await put(p, '[timer, song]'); const last = (await see(p, 2)).at(-1); ok(`${name}: back in the middle of it`, last.join() === '1,1', last); await p.done()
    }
  }
  const read = async () => {
    const p = await open('dynamic-island/Changing', { nogl: true }); const news = () => p.locator('[role=status]').textContent()
    await p.evaluate(() => { window.heard = []; new MutationObserver((all) => { for (const m of all) for (const n of m.addedNodes) if (n.textContent) window.heard.push(n.textContent) }).observe(document.querySelector('[role=status]'), { childList: true, subtree: true, characterData: true }) })
    const heard = async (src) => { await p.evaluate(() => (window.heard = [])); await put(p, src); await settle(p, 200); return p.evaluate(() => window.heard) }
    ok('two at once are both read out', (await heard('[]')).length === 0 && (await heard('[timer, song]')).join('|') === 'Pasta timer, Now playing', await news())
    await heard('[timer]'); ok('the same again is read again', (await heard('[timer, song]')).join('|') === 'Now playing')
    ok('one that waits is not', (await heard(`[timer, song, make('third')]`)).length === 0); ok('until it is shown', (await heard(`[timer, make('third')]`)).join('|') === 'About third', await news())
    ok('and new words in it are not', (await heard(`[timer, make('third', 'now')]`)).length === 0); await p.done()
  }
  const sizes = async () => {
    const p = await open('dynamic-island/Sizes', { nogl: true }); const m = await p.evaluate((q) => [...document.querySelectorAll(q)].map((e) => [getComputedStyle(e).fontSize, e.offsetWidth, e.offsetHeight]), B)
    ok('words of 13, 14 and 15 px', [0, 2, 4].map((i) => m[i][0]).join() === '13px,14px,15px', JSON.stringify(m)); ok('an icon alone is a circle', [1, 3, 5].every((i) => near(m[i][1], m[i][2], 0.5)), JSON.stringify(m)); await p.done()
    const f = await open('dynamic-island/Fits', { nogl: true, wait: 1500 }); const w = await f.evaluate((q) => [...document.querySelectorAll(q)].map((e) => { const t = e.querySelector('.truncate'); return [e.offsetWidth, t ? t.scrollWidth - t.clientWidth : 0] }), B)
    ok('alone it takes the room there is', w[0][0] >= 240 && w[0][0] <= 276, JSON.stringify(w)); ok('beside a droplet both fit', w[1][0] + 48 <= 276 && w[1][0] > 200, JSON.stringify(w)); ok('padding of yours keeps the width of the pane', near((await pane(f).boundingBox()).width, 320), await pane(f).boundingBox()); await f.done()
  }
  const atOnce = async () => {
    const p = await open('dynamic-island/AtOnce'); await p.evaluate(() => window.ring([window.make('call')], 'call')); let seen = 0
    for (let i = 0; i < 25; i++) { seen = Math.max(seen, await p.evaluate((q) => { const e = document.querySelector(q); if (!e || !e.hasAttribute('data-glass-morphing')) return 0; const c = getComputedStyle(e); return +(!/rgba\(.*, 0\)|transparent|\/ 0\)/.test(c.backgroundColor) || !/rgba\(.*, 0\)|transparent/.test(c.borderColor)) }, B)); await settle(p, 20) }
    ok('come and opened in one: no empty pill under the pane', seen === 0, seen); await settle(p, 1500); ok('and it is open', (await pane(p).count()) === 1); await p.evaluate(() => window.ring([window.make('call')], null)); await settle(p, 1500)
    ok('shut, it is a pill as any', (await p.locator(B).count()) === 1 && (await pane(p).count()) === 0); await p.done()
  }
  // (One page with glass at a time.)
  const falls = async () => {
    const p = await open('dynamic-island/Basic', { width: 600, height: 500 })
    const film = p.evaluate((q) => new Promise((done) => { const from = document.querySelector(q).getBoundingClientRect().top; let least = 999, n = 0; const t0 = performance.now(); const go = () => { const e = document.querySelector('[role=dialog] :is(h2, h3, p, button)'); if (e) (n++, (least = Math.min(least, e.getBoundingClientRect().top - from))); performance.now() - t0 < 2500 ? requestAnimationFrame(go) : done([least, n]) }; go() }), B)
    await p.locator(B).first().click(); const [least, n] = await film; ok('at the top of a window: the pane opens downwards and is never thrown out of it', n > 5 && least >= 0, [least, n])
    await p.keyboard.press('Escape'); await until(p, () => !document.querySelector('[role=dialog]')); await p.keyboard.press('Tab'); await p.evaluate((q) => document.querySelector(q).focus(), B); await p.keyboard.press('Enter'); await settle(p, 1200)
    ok('no ring looks out over the open pane', await p.evaluate((q) => { const s = getComputedStyle(document.querySelector(q)); return !/rgb\(50, 145, 255\)/.test(s.boxShadow) }, B)); await p.done()
    const r = await open('dynamic-island/Refs', { nogl: true }); await settle(r, 500); ok('a ref of yours is called once, however often it renders', (await said(r)).filter((s) => s === 'ref').length <= 2 && (await r.evaluate(() => window.renders)) > 4, await said(r)); await r.done()
  }
  await Promise.all([comes().then(atOnce), press().then(places).then(kept).then(behind).then(sizes), hand().then(read)])
  // (What is looked at frame by frame has the machine for itself: beside other pages with glass it is hardly drawn.)
  await fades(); await falls()
}
