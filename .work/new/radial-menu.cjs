// Radial Menu: a round button whose actions come out around it.
module.exports = async ({ open, ok, settle }) => {
  const quiet = { nogl: true, height: 600, width: 700 }
  const button = (p, name = 'Insert') => p.getByRole('button', { name, exact: true })
  const menu = (p) => p.getByRole('menu', { includeHidden: true })
  const items = (p) => p.locator('[role=menuitem]')
  const said = (p) => p.evaluate(() => (window.said ?? []).join())
  const on = (p) => p.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName)
  const gone = async (p) => { for (let i = 0; i < 40; i++) { if (!(await menu(p).count())) return true; await settle(p, 60) } return false }
  const isOut = async (p, b = button(p)) => (await b.getAttribute('aria-expanded')) === 'true'
  const middle = async (l) => { const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
  /** Where they stand from the button's middle, as laid out: [far, degrees clockwise from the top]. */
  const spots = (p, name = 'Insert') => p.evaluate((name) => { const b = [...document.querySelectorAll('button')].find((x) => x.getAttribute('aria-label') === name); const root = b.parentElement, m = root.querySelector('[role=menu]'); return [...m.children].map((c) => { const x = c.offsetLeft + c.offsetWidth / 2, y = c.offsetTop + c.offsetHeight / 2; return [Math.round(Math.hypot(x, y)), Math.round((Math.atan2(x, -y) * 180) / Math.PI)] }) }, name)
  const boxes = (p) => items(p).evaluateAll((all) => all.map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom] }))
  const apart = (b) => b.every((a, i) => b.every((c, j) => i >= j || Math.hypot(a[0] - c[0], a[1] - c[1]) >= a[2] - a[0] + 6))

  const basic = async () => {
    const p = await open('radial-menu/Basic', quiet)
    ok('a round button that has a menu', (await button(p).getAttribute('aria-haspopup')) === 'menu' && !(await isOut(p)) && !(await items(p).count()))
    await button(p).click(); await settle(p, 300); const at = await spots(p); ok('five, evenly round, the first on top', at.map((s) => s[1]).join() === '0,72,144,-144,-72' && new Set(at.map((s) => s[0])).size === 1, at.join(' ')); ok('none on another', apart(await boxes(p)))
    ok('a menu with its name', (await p.getByRole('menu', { name: 'Insert' }).count()) === 1); ok('opened by a mouse the focus is on the button', (await on(p)) === 'Insert')
    await items(p).nth(1).hover(); await settle(p, 400); ok('under the pointer it says its name', (await p.locator('[role=tooltip]').innerText()) === 'Note'); await items(p).nth(3).hover(); await settle(p, 400); ok('and the next one its own', (await p.locator('[role=tooltip]').innerText()) === 'Mail')
    await items(p).nth(3).click({ force: true }); await settle(p, 200); ok('one that is off: nothing', (await isOut(p)) && (await said(p)) === 'open', await said(p))
    await items(p).nth(1).click(); ok('chosen once, and all are back in', (await gone(p)) && (await said(p)) === 'open,shut,Note' && (await on(p)) === 'Insert', await said(p)); await settle(p, 300); ok('no name is left', !(await p.locator('[role=tooltip]').isVisible().catch(() => false)))
    await button(p).click(); await settle(p, 300); await button(p).click(); ok('a press on the button shuts it', await gone(p)); await button(p).click(); await settle(p, 300); await p.mouse.click(5, 5); ok('one outside too', await gone(p))
    for (let i = 0; i < 5; i++) await button(p).click(); await settle(p, 500); ok('five quick presses: open', (await isOut(p)) && (await items(p).count()) === 5); await p.done()
  }
  const keys = async () => {
    const p = await open('radial-menu/Basic', quiet); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await settle(p, 300); ok('Enter: out, the focus on the first, which says its name', (await on(p)) === 'Photo' && (await p.locator('[role=tooltip]').innerText()) === 'Photo', await on(p))
    const seen = []; for (const key of ['ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End', 'p', 'p']) { await p.keyboard.press(key); seen.push(await on(p)) }
    ok('arrows go round, Home, End, a letter', seen.join() === 'Note,Place,Mail,Date,Photo,Date,Mail,Photo,Date,Photo,Place', seen.join())
    await p.keyboard.press('Enter'); ok('Enter chooses', (await gone(p)) && (await said(p)).endsWith('Place') && (await on(p)) === 'Insert', await said(p))
    await p.keyboard.press('ArrowUp'); await settle(p, 200); ok('up: at the last', (await on(p)) === 'Date', await on(p)); await p.keyboard.press('Escape'); ok('Escape shuts, the focus is back', (await gone(p)) && (await on(p)) === 'Insert'); await p.keyboard.press('Space'); await settle(p, 200); await p.keyboard.press('Tab'); ok('Tab goes on and shuts', await gone(p)); await p.done()
    const r = await open('radial-menu/Basic', { ...quiet, dir: 'rtl' }); await r.keyboard.press('Tab'); await r.keyboard.press('Enter'); await settle(r, 200); await r.keyboard.press('ArrowLeft'); const at = await spots(r); ok('right to left: the other way round', (await on(r)) === 'Note' && at[1][1] === -72, at.join(' ')); await r.done()
  }
  const pull = async () => {
    for (const [name, to, want] of [['towards one', [90, -10], 'Note'], ['far past it', [260, -60], 'Note'], ['up', [2, -90], 'Photo'], ['one that is off', [-60, 80], ''], ['and back', [3, 3], '']]) {
      const p = await open('radial-menu/Basic', quiet); const [x, y] = await middle(button(p)); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 40, y + 60, { steps: 3 }); await p.mouse.move(x + to[0], y + to[1], { steps: 6 }); await settle(p, 250)
      const tip = await p.locator('[role=tooltip]').isVisible().catch(() => false); await p.mouse.up(); ok(`pulled ${name}: ${want || 'nothing'}, and shut`, (await gone(p)) && (await said(p)) === ['open', 'shut', want].filter(Boolean).join() && tip === (name !== 'and back'), `${await said(p)} ${tip}`)
      await button(p).click(); await settle(p, 200); ok('the next press opens', await isOut(p)); await p.done()
    }
    const h = await open('radial-menu/Basic', quiet); const [x, y] = await middle(button(h)); await h.mouse.move(x, y); await h.mouse.down(); await settle(h, 500); ok('held: they come out', await isOut(h)); await h.mouse.up(); await settle(h, 300); ok('let go there: they stay', (await isOut(h)) && (await said(h)) === 'open', await said(h)); await h.mouse.down(); await h.mouse.move(x + 60, y - 20, { steps: 4 }); await h.mouse.up(); ok('and one that is out already is pulled at too', (await gone(h)) && (await said(h)) === 'open,shut,Note', await said(h)); await h.done()
    const t = await open('radial-menu/Basic', { ...quiet, touch: true, width: 390 }); const [a, b] = await middle(button(t)); const c = await t.context().newCDPSession(t); const touch = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await touch('touchStart', a, b); for (let i = 1; i <= 6; i++) await touch('touchMove', a + 12 * i, b - 4 * i); await settle(t, 200); ok('a finger pulls too', await isOut(t)); await touch('touchEnd'); ok('and chooses', (await gone(t)) && (await said(t)) === 'open,shut,Note', await said(t))
    await button(t).tap(); await settle(t, 300); await items(t).nth(2).tap(); ok('or taps twice', (await gone(t)) && (await said(t)).endsWith('open,shut,Place'), await said(t)); await t.done()
  }
  const room = async () => {
    const p = await open('radial-menu/Corners', { ...quiet, width: 390, height: 640 })
    for (const name of ['fixed top-2 left-2', 'fixed top-2 right-2', 'fixed bottom-2 left-2', 'fixed right-2 bottom-2', 'fixed top-1/2 left-2', 'fixed top-1/2 right-2', 'fixed top-2 left-1/2', 'fixed bottom-2 left-1/2']) {
      await button(p, name).click(); await settle(p, 250); const b = await boxes(p); ok(`${name}: all in the window, none on another`, b.length === 5 && b.every(([l, t, r, d]) => l >= 7 && t >= 7 && r <= 383 && d <= 633) && apart(b), JSON.stringify(b.map((x) => x.map(Math.round)))); await p.keyboard.press('Escape'); await gone(p)
    }
    await p.done()
    const x = await open('radial-menu/Boxed', quiet); await button(x).click(); await settle(x, 250); const b = await boxes(x), c = await x.locator('.overflow-hidden').boundingBox(); ok('in a box that cuts: all in it', b.every(([l, t, r, d]) => l >= c.x && t >= c.y && r <= c.x + c.width && d <= c.y + c.height) && apart(b), JSON.stringify([c, b.map((v) => v.map(Math.round))])); await x.done()
    for (const width of [320, 700]) { const m = await open('radial-menu/Many', { ...quiet, width }); await button(m).click(); await settle(m, 400); const b = await boxes(m); ok(`24 at ${width}: in the window, none on another`, b.length === 24 && b.every(([l, t, r, d]) => l >= 0 && t >= 0 && r <= width && d <= 600) && apart(b), JSON.stringify(b.map((v) => v.map(Math.round)))); await m.done() }
    const a = await open('radial-menu/Any', quiet); await a.evaluate(() => window.set({ spread: 'top' })); await button(a).click(); await settle(a, 250); let s = await spots(a); ok('on top: half round, read from the left', s.every((v) => Math.abs(v[1]) <= 90) && s[0][1] < s[4][1], s.join(' '))
    for (const [side, middleAt] of [['bottom', 180], ['end', 90], ['start', -90]]) { await a.evaluate((v) => window.set({ spread: v }), side); await settle(a, 120); s = await spots(a); ok(`${side}: half round`, s.every((v) => Math.abs(((v[1] - middleAt + 540) % 360) - 180) <= 91), s.join(' ')) }
    await a.evaluate(() => window.set({ radius: 130, size: 'sm' })); await settle(a, 200); s = await spots(a); ok('a radius of yours', s.every((v) => Math.abs(v[0] - 130) <= 1), s.join(' ')); await a.evaluate(() => { window.set({}); window.count(1) }); await settle(a, 200); ok('one: on top', (await spots(a)).join() === '82,0', (await spots(a)).join()); await a.evaluate(() => window.count(0)); await settle(a, 300); ok('none, while they are out: shut', !(await items(a).count())); await a.evaluate(() => window.count(6)); await settle(a, 300); ok('and there again', (await items(a).count()) === 6)
    await a.setViewportSize({ width: 200, height: 600 }); await settle(a, 300); const w = await boxes(a); ok('the window grows narrow while they are out', w.every(([l, , r]) => l >= 0 && r <= 200), JSON.stringify(w.map((v) => v.map(Math.round)))); await a.done()
  }
  const yours = async () => {
    const p = await open('radial-menu/Held', quiet); await p.evaluate(() => { window.how = 'no' }); await button(p).click(); await settle(p, 400); ok('a parent that refuses: shut', !(await isOut(p)) && !(await items(p).count())); await p.evaluate(() => { window.how = 80 }); await button(p).click(); await settle(p, 500); ok('one that is late', await isOut(p)); await p.evaluate(() => window.show(false)); ok('shut by you', await gone(p)); await p.done()
    const l = await open('radial-menu/Looks', quiet); for (const [size, px] of [['sm', 32], ['md', 40], ['lg', 48]]) { const b = await button(l, size).boundingBox(); ok(`${size}: ${px} px`, Math.round(b.width) === px && Math.round(b.height) === px, JSON.stringify(b)) }
    ok('id, data and ref are the button\'s', await l.evaluate(() => { const e = document.getElementById('own'); return e.tagName === 'BUTTON' && e.dataset.mine === 'yes' && window.el === e && window.refs <= 2 }), await l.evaluate(() => window.refs)); await button(l, 'off').click({ force: true }); await settle(l, 200); ok('off: nothing', !(await items(l).count())); await l.done()
    const e = await open('radial-menu/Empty', quiet); await button(e).click(); await settle(e, 200); ok('none: a button and nothing more', (await button(e).getAttribute('aria-haspopup')) === null && !(await items(e).count())); await e.done()
    const f = await open('radial-menu/InForm', quiet); await button(f).click(); await settle(f, 200); await items(f).nth(0).click(); await settle(f, 300); ok('in a form no press sends it', !(await said(f)).includes('sent')); await f.done()
    const d = await open('radial-menu/InDialog', quiet); await settle(d, 500); await button(d).click(); await settle(d, 300); const b = await boxes(d); ok('in a dialog: none on another', b.length === 5 && apart(b), JSON.stringify(b.map((v) => v.map(Math.round)))); await d.keyboard.press('Escape'); await settle(d, 500); ok('Escape shuts it alone', (await d.getByText('Work', { exact: true }).isVisible()) && !(await said(d)).includes('dialog'), await said(d)); await d.done()
    const o = await open('radial-menu/Out', quiet); await settle(o, 200); ok('out at first', (await items(o).count()) === 5 && (await isOut(o))); await o.done()
    const r = await open('radial-menu/Basic', { ...quiet, reduced: true, nogl: false }); await button(r).click(); await settle(r, 400); ok('less motion: they stand where they stand', apart(await boxes(r))); await items(r).nth(0).click(); ok('and go', await gone(r)); await r.done()
  }
  const glass = async () => {
    const p = await open('radial-menu/Basic', { width: 500, height: 420 }); await p.evaluate(() => { window.seen = []; const go = () => { const m = document.querySelector('[role=menu]'); if (m) { const b = document.querySelector('[aria-haspopup]').getBoundingClientRect(), c = m.children[1]?.getBoundingClientRect(); if (c) window.seen.push(Math.round(Math.hypot(c.x + c.width / 2 - b.x - b.width / 2, c.y + c.height / 2 - b.y - b.height / 2))) } requestAnimationFrame(go) }; go() })
    await button(p).click(); await settle(p, 1800); let s = await p.evaluate(() => window.seen.splice(0)); ok('they come out of the button and rest in their places', s[0] < 30 && Math.abs(s.at(-1) - 82) <= 1 && Math.max(...s) <= 90 && new Set(s).size > 4, s.join(' ')); ok('nothing written on them is left', (await menu(p).evaluate((m) => [...m.children].map((c) => c.style.transform).join(''))) === '')
    await p.keyboard.press('Escape'); await gone(p); s = await p.evaluate(() => window.seen.splice(0)); ok('and go back into it', s.at(-1) < 12, s.join(' '))
    await button(p).click(); await settle(p, 120); await button(p).click(); await settle(p, 60); await button(p).click(); await settle(p, 1800); s = await p.evaluate(() => window.seen.splice(0)); ok('turned round twice half way: they rest in their places', Math.abs(s.at(-1) - 82) <= 1, s.join(' ')); await p.done()
    const g = await open('radial-menu/Going', { width: 500, height: 420 }); for (let i = 0; i < 4; i++) { await button(g).click(); await settle(g, 90); await g.evaluate(() => window.there(false)); await settle(g, 60); await g.evaluate(() => window.there(true)); await settle(g, 60) } await button(g).click(); await settle(g, 900); ok('taken away on the way out, and new: right', (await items(g).count()) === 5); await g.done()
  }
  // Judge 7: with no WebGL2, on a dark page, the white icons were lost on what is bright.
  const bright = async () => {
    const reads = (p, name) => p.evaluate((name) => { const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), px = (...fills) => { for (const f of fills) { c.fillStyle = f; c.fillRect(0, 0, 9, 9) } return [...c.getImageData(1, 1, 1, 1).data] }, lum = (v) => v.slice(0, 3).map((x) => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0); return Math.min(...[document.querySelector(`[aria-label="${name}"]`), ...document.querySelectorAll('[role=menuitem]')].map((b) => { const s = getComputedStyle(b), g = lum(px('#f1cf76', s.backgroundColor)), w = lum(px('#f1cf76', s.backgroundColor, s.color)); return (Math.max(g, w) + 0.05) / (Math.min(g, w) + 0.05) })) }, name)
    for (const theme of ['dark', 'light']) { const p = await open('radial-menu/Bright', { ...quiet, theme }); for (const name of ['Insert', 'Tinted']) { await p.getByRole('button', { name }).click(); await settle(p, 500); const r = await reads(p, name); ok(`no WebGL2, ${theme}, ${name}: the icons read over what is bright`, r >= 4, r); await p.keyboard.press('Escape'); await settle(p, 500) } await p.done() }
    const g = await open('radial-menu/Bright', { theme: 'dark' }); await settle(g, 600); ok('and glass has no ground of its own', (await button(g).evaluate((b) => getComputedStyle(b).backgroundColor)) === 'rgba(0, 0, 0, 0)', await button(g).evaluate((b) => getComputedStyle(b).backgroundColor)); await g.done()
  }
  // Judge 8: scrolled away while they are out.
  const scrolled = async () => {
    const to = async (p, y) => { await p.evaluate((y) => window.scrollTo(0, y), y); await settle(p, 400) }
    const p = await open('radial-menu/Scrolled', quiet); await button(p).click(); await settle(p, 500); await to(p, 60); ok('scrolled a little: they stay out', (await items(p).count()) === 5); await to(p, 700); ok('the button is out of sight: they are shut, told once', (await gone(p)) && (await said(p)) === 'open,shut', await said(p)); await p.done()
    const b = await open('radial-menu/Below', quiet); await to(b, 100); ok('open from the start, further down: it waits there', (await items(b).count()) === 5); await to(b, 900); ok('and is still open when one comes to it', (await items(b).count()) === 5 && (await said(b)) === '', await said(b)); await b.done()
  }

  await Promise.all([basic(), keys(), pull()])
  await Promise.all([scrolled()])
  await Promise.all([bright()])
  await Promise.all([room(), yours()])
  // (By itself: beside others a page may get no frames.)
  await glass()
}
