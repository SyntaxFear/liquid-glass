const TILE = '[data-glass-dock-tile]'
module.exports = async ({ open, ok, settle }) => {
  const near = (a, b, d = 1) => Math.abs(a - b) <= d
  const boxes = (p) => p.evaluate((q) => [...document.querySelectorAll(q)].map((e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, m: r.left + r.width / 2 } }), TILE)
  const root = (p) => p.evaluate(() => { const r = document.querySelector('[role=toolbar]').parentElement.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round).join() })
  const said = (p) => p.evaluate(() => window.said ?? [])
  const focus = (p) => p.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName)
  const styles = (p) => p.evaluate((q) => [...document.querySelectorAll(`${q},[data-glass-dock-part]`)].map((e) => e.style.transform).join('') + document.querySelector('[role=toolbar]').style.cssText, TILE)

  // (A machine without a graphics card draws a few frames a second while others work on it: not a time, but what is waited for.)
  const grown = async (p, i, w = 72) => { for (let n = 0; n < 60; n++) { const b = (await boxes(p))[i]; if (near(b.w, w, 0.3)) break; await settle(p, 120) } await settle(p, 200) }
  const rested = async (p) => { for (let n = 0; n < 60 && (await styles(p)); n++) await settle(p, 120) }

  const mouse = async () => {
    const p = await open('dock/Basic')
    const [at, was] = [await boxes(p), await root(p)]
    await p.mouse.move(at[1].m - 5, at[1].y + 20); await settle(p, 300); await p.mouse.move(at[1].m, at[1].y + 24); await grown(p, 1)
    const big = await boxes(p)
    ok('the icon under the mouse is half as large again', near(big[1].w, 72, 1.5), big[1].w)
    ok('and stays under it', near(big[1].m, at[1].m, 1), `${big[1].m} ${at[1].m}`)
    ok('its neighbours grow less and no two lie on each other', big[0].w > 50 && big[0].w < big[1].w && big.every((b, i) => !i || b.x >= big[i - 1].x + big[i - 1].w - 0.5), JSON.stringify(big))
    ok('nothing around the dock moves', (await root(p)) === was, await root(p))
    const host = await p.evaluate(() => { const r = document.querySelector('[role=toolbar]').getBoundingClientRect(); return [r.left, r.right] })
    ok('the glass reaches round all of them', host[0] < big[0].x && host[1] > big[3].x + big[3].w, host)
    ok('the name is there', (await p.locator('[data-slot^=tooltip]:not(button)').first().textContent()) === 'Calendar')
    // Along the row in steps: a press at any place meets the icon that is seen there, and the row is never left.
    let lost = 0
    for (let x = at[0].x; x < at[2].x + 48; x += 9) { await p.mouse.move(x, at[0].y + 30); await settle(p, 40); if (!(await p.evaluate(([a, b]) => !!document.elementFromPoint(a, b)?.closest('[data-glass-dock-tile],[role=toolbar]'), [x, at[0].y + 30]))) lost++ }
    ok('the pointer never falls out of the row', lost === 0, lost)
    await p.mouse.move(at[1].m, at[1].y + 24); await settle(p, 500); await p.mouse.down(); await p.mouse.up()
    ok('a press starts that one, once', (await said(p)).join() === 'calendar', await said(p))
    await p.mouse.move(5, 700); await rested(p)
    ok('all is as before once it has gone', (await styles(p)) === '' && JSON.stringify(await boxes(p)) === JSON.stringify(at), await styles(p))
    await p.done()
  }
  const quick = async () => {
    const p = await open('dock/Changing')
    const at = await boxes(p)
    for (let i = 0; i < 6; i++) { await p.mouse.move(at[i % 3].m, at[0].y + 20); await settle(p, 30); await p.mouse.move(5, 700); await settle(p, 20) }
    await p.mouse.move(at[2].m, at[0].y + 20); await settle(p, 200)
    await p.evaluate(() => window.put(1)); await settle(p, 200); await p.evaluate(() => window.put(6)); await settle(p, 300)
    await p.mouse.move(5, 700); await rested(p)
    ok('in and out quickly, and icons that come and go under the pointer: at rest again', (await styles(p)) === '' && (await boxes(p)).length === 6, await styles(p))
    await p.evaluate(() => window.badge(140)); await settle(p, 900)
    ok('a badge changed from outside', (await p.locator(TILE).first().getAttribute('aria-label')) === 'App 1, 140 new')
    await p.done()
  }
  const keys = async () => {
    const p = await open('dock/Basic')
    await p.keyboard.press('Tab'); await grown(p, 0)
    ok('Tab reaches the first', (await focus(p)) === 'Mail, open, 3 new', await focus(p))
    ok('and it grows', near((await boxes(p))[0].w, 72, 1.5), (await boxes(p))[0].w)
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await grown(p, 2)
    ok('the arrows go along', (await focus(p)) === 'Notes' && near((await boxes(p))[2].w, 72, 1.5), await focus(p))
    await p.keyboard.press('End'); const end = await focus(p); await p.keyboard.press('ArrowRight'); const round = await focus(p); await p.keyboard.press('Home')
    ok('Home, End, and round', end === 'Music' && round.startsWith('Mail') && (await focus(p)).startsWith('Mail'), [end, round])
    await p.keyboard.press('Enter'); await p.keyboard.press('Space')
    ok('Enter and Space start it', (await said(p)).join() === 'mail,mail', await said(p))
    await p.keyboard.press('Tab'); await rested(p)
    ok('one tab stop, and small again', !(await focus(p))?.includes('Calendar') && (await styles(p)) === '', await focus(p))
    await p.done()
    const r = await open('dock/Basic', { dir: 'rtl', lang: 'ar' })
    await r.keyboard.press('Tab'); await r.keyboard.press('ArrowLeft')
    ok('right to left the arrows turn round', (await focus(r)) === 'Calendar', await focus(r))
    const at = await boxes(r), was = await root(r); await r.mouse.move(1, 1); await r.evaluate(() => document.activeElement.blur()); await rested(r)
    const rest = await boxes(r); await r.mouse.move(rest[1].m, rest[1].y + 20); await grown(r, 1)
    const b = await boxes(r); ok('and the mouse holds its icon there too', near(b[1].m, rest[1].m, 1) && near(b[1].w, 72, 1.5) && (await root(r)) === was, JSON.stringify([rest[1], b[1], at.length]))
    await r.done()
  }
  const finger = async () => {
    const p = await open('dock/Basic', { touch: true, width: 390 })
    await p.locator(TILE).nth(2).tap(); await settle(p, 700)
    ok('a finger: started once, nothing grows', (await said(p)).join() === 'notes' && (await styles(p)) === '', `${await said(p)} ${await styles(p)}`)
    await p.done()
    const q = await open('dock/Many', { touch: true, width: 320, nogl: true })
    const row = '[role=toolbar] > div'
    const m = await q.evaluate((s) => { const e = document.querySelector(s); return [e.scrollWidth > e.clientWidth, e.style.maskImage !== '', document.documentElement.scrollWidth, getComputedStyle(e).overflowY] }, row)
    ok('sixty icons on 320 px: the row scrolls, fades and stays in the page', m[0] && m[1] && m[2] <= 320 && m[3] === 'hidden', m)
    await q.keyboard.press('Tab'); await q.keyboard.press('End'); await settle(q, 500)
    ok('the last is brought into view', await q.evaluate((s) => { const e = document.querySelector(s).getBoundingClientRect(), r = document.activeElement.getBoundingClientRect(); return r.left >= e.left && r.right <= e.right + 0.5 }, row), await focus(q))
    await q.setViewportSize({ width: 320, height: 500 }); await q.done()
  }
  const work = async () => {
    const p = await open('dock/Work', { nogl: true, quiet: true }); const item = p.locator(TILE).first()
    const hops = () => p.evaluate((q) => document.querySelector(q).firstElementChild.getAnimations().length, TILE)
    await item.click(); await item.click(); await item.click(); await settle(p, 100)
    ok('while it starts it hops, is busy, and a second press does nothing', (await hops()) === 1 && (await item.getAttribute('aria-busy')) === 'true' && (await said(p)).join() === 'start', await said(p))
    const lift = await p.evaluate(async (q) => { const e = document.querySelector(q).firstElementChild; let top = 0; for (let i = 0; i < 30; i++) { top = Math.min(top, parseFloat((getComputedStyle(e).translate.split(' ')[1]) ?? 0)); await new Promise((r) => setTimeout(r, 20)) } return top }, TILE)
    ok('it leaves the ground', lift < -5 || lift <= -20, lift)
    await p.evaluate(() => window.settle(true)); await settle(p, 800)
    ok('done: it stands still and is open', (await hops()) === 0 && (await item.getAttribute('aria-label')) === 'Notes, open' && !(await item.getAttribute('aria-busy')), await item.getAttribute('aria-label'))
    await item.click(); await settle(p, 100)
    await p.evaluate(() => { window.addEventListener('unhandledrejection', (e) => { window.un = e.reason.message; e.preventDefault() }); window.settle(false) }); await settle(p, 800)
    ok('a failure ends it too, and is yours to hear', (await hops()) === 0 && (await p.evaluate(() => window.un)) === 'expected')
    await item.click(); await p.evaluate(() => window.mount(false)); await p.evaluate(() => window.settle(true)); await settle(p, 300)
    ok('taken away in the middle', p.errs.length === 0, p.errs)
    await p.done()
    const r = await open('dock/Work', { nogl: true, reduced: true }); await r.locator(TILE).first().click(); await settle(r, 200)
    ok('reduced motion: it breathes and does not hop', await r.evaluate((q) => { const [a] = document.querySelector(q).firstElementChild.getAnimations(); return a.effect.getKeyframes().every((k) => !k.translate && k.opacity) }, TILE))
    await r.done()
    const s = await open('dock/Basic', { reduced: true }); const at = await boxes(s); await s.mouse.move(at[1].m, at[1].y + 20); await settle(s, 600)
    ok('reduced motion: nothing grows', (await styles(s)) === '', await styles(s)); await s.done()
  }
  const parts = async () => {
    const p = await open('dock/Links', { nogl: true }); const l = p.locator(TILE)
    ok('a link stays a link, with its name and class', await l.first().evaluate((e) => e.tagName === 'A' && e.getAttribute('aria-label') === 'Home' && e.classList.contains('own-link')))
    await l.nth(1).click({ force: true }); await l.nth(2).click({ force: true })
    ok('what is off does nothing', !(await p.evaluate(() => location.hash)) && !(await said(p)).length, await p.evaluate(() => location.hash))
    await l.first().click(); ok('the link goes', (await p.evaluate(() => location.hash)) === '#home')
    await p.keyboard.press('ArrowRight'); ok('what is off can still be reached and read', (await focus(p)) === 'Off' && (await l.nth(1).getAttribute('aria-disabled')) === 'true', await focus(p)); await p.keyboard.press('Enter')
    ok('Enter on it neither', (await p.evaluate(() => location.hash)) === '#home'); await p.done()
    const f = await open('dock/InForm', { nogl: true }); await f.locator(TILE).click(); await f.keyboard.press('Enter'); ok('in a form it sends nothing', (await said(f)).join() === 'mail,mail', await said(f)); await f.done()
    const n = await open('dock/None', { nogl: true }); ok('with nothing in it there is nothing', await n.evaluate(() => document.getElementById('none').getClientRects().length === 0)); await n.done()
    const o = await open('dock/Odd', { nogl: true }); const names = await o.locator(TILE).evaluateAll((a) => a.map((e) => e.getAttribute('aria-label')).join(';'))
    ok('odd counts', names === 'Item 0;Item 1;Item 2;Item 3, 99 new;Item 4, 100 new;Item 5;Item 6;Item 7;Item 8, 1 new', names)
    ok('over 99 it says 99+', (await o.locator(TILE).nth(4).textContent()).includes('99+') || (await o.locator(`${TILE} [aria-hidden]`).allTextContents()).join().includes('+')); await o.done()
    const w = await open('dock/Own', { nogl: true }); const own = await w.evaluate((q) => { const r = document.getElementById('own'), t = document.querySelector(q), i = document.querySelector('img').getBoundingClientRect(); return [r.dataset.mine, r.style.marginTop, r.getBoundingClientRect().width, t.classList.contains('mine'), t.dataset.test, t.style.backgroundColor, i.width, i.height] }, TILE)
    ok('ref, id, style, class, data and a face of its own', own.join() === 'own,30px,968,true,mail,rgb(10, 132, 255),40,40', own.join())
    await w.locator(TILE).first().click(); ok('handlers of theirs beside ours', (await said(w)).join() === 'down,click,select', await said(w)); await w.done()
    const x = await open('dock/Fixed', { width: 390, touch: true }); const r = await x.evaluate(() => { const b = document.querySelector('[role=toolbar]').getBoundingClientRect(); return [b.left, innerWidth - b.right, innerHeight - b.bottom, document.documentElement.scrollWidth] })
    ok('fixed at the foot of a phone, in the middle', near(r[0], r[1]) && r[0] >= 15 && near(r[2], 16) && r[3] === 390, r); await x.done()
    const d = await open('dock/Basic', { in: 'Dialog', nogl: true }); await d.locator(TILE).nth(1).focus(); await d.keyboard.press('ArrowRight'); await settle(d, 900); await d.keyboard.press('Escape'); await settle(d, 500); const first = await d.locator('[role=dialog]').count(); if (first) await d.keyboard.press('Escape'); await settle(d, 600)
    ok('in a dialog Escape closes the name, then the dialog', first === 1 && (await d.locator('[role=dialog]').count()) === 0, first); await d.done()
  }
  const beside = async () => {
    const p = await open('dock/Beside', { width: 500 }); const at = await boxes(p); let page = 500, out = 0, box = 0, big = 0
    const edge = await p.evaluate(() => { const r = document.querySelector('.overflow-hidden').getBoundingClientRect(); return [r.left, r.right] })
    for (const i of [0, 3, 7, 8, 12]) {
      await p.mouse.move(at[i].m, at[i].y + 24); let last = -1
      for (let n = 0; n < 40; n++) { await settle(p, 60); const now = await p.evaluate(() => document.documentElement.scrollWidth), b = await boxes(p); page = Math.max(page, now); const mine = i < 8 ? b.slice(0, 8) : b.slice(8), [l, r] = i < 8 ? [0, 500] : edge; const gone = Math.max(l - mine[0].x, mine.at(-1).x + mine.at(-1).w - r); if (i < 8) out = Math.max(out, gone); else box = Math.max(box, gone); big = Math.max(big, b[i].w); if (n > 6 && b[i].w === last) break; last = b[i].w }
      await p.mouse.move(5, 700); await rested(p)
    }
    ok('little room beside it: the page never gets wider', page <= 500, page)
    ok('and no icon leaves the window, or the box that cuts it', out <= 0.5 && box <= 0.5, [out, box]); ok('they still grow, less', big > 50 && big < 72, big)
    await p.done()
    const q = await open('dock/Marks', { nogl: true })
    const m = await q.evaluate((s) => [...document.querySelectorAll(s)].map((e) => { const i = e.querySelector('svg').getBoundingClientRect(), b = e.lastElementChild.getBoundingClientRect(), row = e.closest('[role=toolbar]').firstElementChild.nextElementSibling ?? e; return { over: Math.max(0, i.right - b.left) * Math.max(0, b.bottom - i.top) / (i.width * i.height), top: b.top - e.closest('[role=toolbar]').getBoundingClientRect().top } }), TILE)
    ok('a count or a word leaves the icon to be seen, and is not cut at the top', m.every((x) => x.over < 0.2 && x.top >= -0.5), JSON.stringify(m)); await q.done()
  }
  const comes = async () => {
    const p = await open('dock/Changing'); const at = await boxes(p); const wide = async () => Math.max(...(await boxes(p)).map((b) => b.w))
    // (It stands near the edge of the page: they grow by a fifth there.)
    await p.mouse.move(at[1].m, at[1].y + 20); await settle(p, 1500)
    for (const n of [4, 2, 5]) {
      const least = await p.evaluate(async ([n, q]) => { window.put(n); let least = 99; for (let i = 0; i < 12; i++) { await new Promise(requestAnimationFrame); least = Math.min(least, Math.max(...[...document.querySelectorAll(q)].map((e) => e.getBoundingClientRect().width))) } return least }, [n, TILE])
      await settle(p, 300); const over = await p.evaluate(() => getComputedStyle(document.querySelector('[role=toolbar] > div')).overflowX)
      ok(`while it is grown the row becomes ${n}: it stays grown`, least > 54 && (await wide()) > 54 && over === 'visible', [least, await wide(), over])
      const now = await boxes(p); ok('and no two lie on each other', now.length === n && now.every((b, i) => !i || b.x >= now[i - 1].x + now[i - 1].w - 0.5), JSON.stringify(now))
    }
    await p.mouse.move(5, 700); await rested(p); const rest = await boxes(p); await p.mouse.move(rest[2].m, rest[2].y + 20); await settle(p, 1500)
    ok('and it grows again afterwards', (await wide()) > 54, await wide()); await p.done()
  }
  const ring = async () => {
    const f = await open('dock/Faces', { nogl: true })
    const rows = await f.evaluate((q) => [...document.querySelectorAll('[role=toolbar]')].map((t) => [...new Set([...t.querySelectorAll(q)].map((e) => { const a = e.getBoundingClientRect(), b = e.closest('[data-glass-dock-part]').getBoundingClientRect(); return [a.top, b.height - a.height].map(Math.round).join() }))]), TILE)
    ok('a face, an icon and a colour stand in one line, at each size', rows.every((r) => r.length === 1 && r[0].endsWith(',0')), JSON.stringify(rows)); await f.done()
    const p = await open('dock/Basic', { nogl: true }); await p.keyboard.press('Tab'); await settle(p, 300)
    ok('the ring of the keys leaves the dot under the icon alone', await p.evaluate((q) => { const e = document.querySelector(q), s = getComputedStyle(e); return s.outlineStyle === 'solid' && parseFloat(s.outlineOffset) + parseFloat(s.outlineWidth) <= 1 }, TILE)); await p.done()
  }
  // (One page with glass at a time, beside one without.)
  await Promise.all([mouse().then(quick).then(keys).then(finger).then(beside).then(comes), parts().then(work).then(ring)])
}
