module.exports = async ({ open, ok, settle }) => {
  const B = 'button[aria-label="Back to top"]'
  const there = (p) => p.evaluate((B) => { const b = document.querySelector(B); return !!b && !b.closest('[inert]') }, B)
  const y = (p) => p.evaluate(() => Math.round(scrollY))
  const to = async (p, top, ms = 120) => { await p.evaluate((top) => scrollTo({ top, behavior: 'instant' }), top); await settle(p, ms) }
  const top = (p, q) => p.waitForFunction((q) => (q ? document.querySelector(q).scrollTop : scrollY) === 0, q, { timeout: 5000 }).then(() => true, () => false)

  const page = async () => {
    const p = await open('back-to-top/OnPage', { nogl: true })
    ok('at the top it is not there', !(await p.locator(B).count()))
    await to(p, 400); ok('400 px down: not yet', !(await there(p))); await to(p, 401); ok('401: there', await there(p)); await settle(p, 800)
    const box = await p.locator(B).boundingBox(); ok('48 px, 16 from the corner', box.width === 48 && box.height === 48 && Math.round(1000 - box.x - 48) === 16 && Math.round(760 - box.y - 48) === 16, JSON.stringify(box))
    await to(p, 100); ok('back up by hand: it goes, and is out of the page', !(await there(p))); await settle(p, 200); ok('gone', !(await p.locator(B).count()))
    await to(p, 1e5, 900); const ring = () => p.evaluate(() => document.querySelector('[role=progressbar]').getAttribute('aria-valuenow')); ok('at the end the ring is full', (await ring()) === '100', await ring())
    ok('named, and the ring is not read', (await p.locator(B).ariaSnapshot()).trim() === '- button "Back to top"', await p.locator(B).ariaSnapshot())
    const ys = p.evaluate(async () => { const out = []; const t = performance.now(); while (performance.now() - t < 300) { await new Promise(requestAnimationFrame); out.push(scrollY) } return out })
    await p.locator(B).click(); const way = await ys; ok('a press: it glides', new Set(way).size > 3 && way.every((v, i) => !i || v <= way[i - 1]), way.length); ok('to the top', await top(p)); await settle(p, 300); ok('and is gone', !(await p.locator(B).count()))
    ok('your handler', (await p.evaluate(() => window.said.join())) === 'click'); await p.keyboard.press('Tab'); ok('Tab goes on from the top', (await p.evaluate(() => document.activeElement.textContent)) === 'Line 0', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)))
    ok('nothing is left on the page', await p.evaluate(() => !document.body.hasAttribute('tabindex') && !document.body.style.outline)); await p.done()
  }
  const keys = async () => {
    const p = await open('back-to-top/OnPage', { nogl: true }); await to(p, 1200)
    await p.locator(B).focus(); await p.keyboard.press('Enter'); ok('Enter', await top(p)); await settle(p, 250); await p.keyboard.press('Tab'); ok('the focus goes along', (await p.evaluate(() => document.activeElement.textContent)) === 'Line 0')
    await to(p, 1200); await p.locator(B).focus(); await p.keyboard.press('Space'); ok('Space, and it scrolls no page down', await top(p)); await p.done()
    const r = await open('back-to-top/OnPage', { nogl: true, reduced: true }); await to(r, 1500); await r.locator(B).click(); ok('reduced motion: it jumps', (await y(r)) === 0); await to(r, 1500, 60); ok('and does not grow', await r.evaluate((B) => ['none', '1'].includes(getComputedStyle(document.querySelector(B).parentElement).scale), B)); await r.done()
    const t = await open('back-to-top/OnPage', { nogl: true, touch: true, width: 390 }); await to(t, 1200); await t.locator(B).tap(); ok('a tap', await top(t)); await t.done()
    const s = await open('back-to-top/Stops', { nogl: true }); await to(s, 900); await s.locator(B).click(); await settle(s, 400); ok('called off: it stays', (await y(s)) === 900); await s.done()
    const w = await open('back-to-top/Grows', { nogl: true }); await w.evaluate(() => window.lines(400)); await to(w, 15000); await w.locator(B).click(); await settle(w, 60); await w.mouse.move(300, 300); await w.mouse.wheel(0, 400); await settle(w, 900); ok('a wheel stops the way up', (await y(w)) > 0, await y(w)); await w.done()
  }
  const boxes = async () => {
    const p = await open('back-to-top/Both', { nogl: true }), move = (q, n) => p.evaluate(([q, n]) => document.querySelector(q).scrollTo({ top: n, behavior: 'instant' }), [q, n]).then(() => settle(p, 120))
    await move('[data-side]', 900); ok('a sidebar that scrolls is not the page', !(await there(p)))
    await to(p, 300); await move('[data-inner]', 1500); ok('nor is a list on the page, right under the button', !(await there(p)))
    await to(p, 700); await p.locator(B).click(); ok('the page goes up, the list stays', (await top(p)) && (await p.evaluate(() => document.querySelector('[data-inner]').scrollTop)) === 1500); await p.done()
    const a = await open('back-to-top/App', { nogl: true }); await a.evaluate(() => document.querySelector('[data-app]').scrollTo({ top: 900, behavior: 'instant' })); await settle(a, 150); ok('an app whose page is a box', await there(a)); await a.locator(B).click(); ok('that box goes up', await top(a, '[data-app]')); await a.done()
    const f = await open('back-to-top/Basic', { nogl: true }); ok('in a frame: there from the start, where one is down already', await there(f)); const [b, c] = [await f.locator(B).boundingBox(), await f.locator('[data-box]').boundingBox()]; ok('in its corner', Math.abs(c.x + c.width - b.x - b.width - 16) < 1.5 && Math.abs(c.y + c.height - b.y - b.height - 16) < 1.5, JSON.stringify([b, c]))
    await f.locator(B).click(); ok('the frame goes up', await top(f, '[data-box]')); ok('and has the focus, without a new tab stop', await f.evaluate(() => document.activeElement === document.querySelector('[data-box]') && document.activeElement.getAttribute('tabindex') === '0')); await f.done()
    const s = await open('back-to-top/Short', { nogl: true }); ok('a page that does not scroll', !(await s.locator(B).count())); await s.done()
  }
  const rest = async () => {
    const p = await open('back-to-top/Grows', { nogl: true }); await to(p, 1500); ok('there', await there(p)); await p.evaluate(() => window.lines(5)); await settle(p, 350); ok('the page became short: it goes', !(await p.locator(B).count())); await p.evaluate(() => window.lines(90)); await to(p, 900); ok('and long again: it is back', await there(p)); await p.done()
    const l = await open('back-to-top/Leaves', { nogl: true }); await to(l, 900); await l.evaluate(() => window.leave()); await to(l, 1200); ok('gone with its page: nothing is heard any more', !(await l.locator(B).count())); await l.done()
    for (const dir of ['ltr', 'rtl']) { const s = await open('back-to-top/Places', { nogl: true, dir }); await to(s, 900, 900); const b = await s.locator(B).boundingBox(), x = dir === 'ltr' ? b.x : 1000 - b.x - b.width; ok(`${dir}: its place, lifted, your id`, Math.round(x) === 16 && Math.round(760 - b.y - b.height) === 96 && (await s.locator(B).getAttribute('id')) === 'own', JSON.stringify(b)); await s.done() }
    const c = await open('back-to-top/OnPage', { nogl: true }); await to(c, 900); await to(c, 100, 60); await to(c, 900, 60); await settle(c, 400); ok('turned round as it goes: it stays', await there(c)); await c.done()
    const g = await open('back-to-top/Again', { nogl: true }), m = await g.evaluate(async (B) => { const b = document.querySelector(B), svg = b.querySelector('svg'), seen = new Set(); for (let i = 0; i < 25; i++) { seen.add([b, svg].map((x) => x.getBoundingClientRect().x.toFixed(1) + x.getBoundingClientRect().width.toFixed(1)).join()); await new Promise((r) => setTimeout(r, 20)) } return { looks: seen.size, same: svg.isConnected } }, B); ok('a parent that draws itself again moves nothing', m.looks === 1 && m.same, JSON.stringify(m)); await g.done()
    const n = await open('back-to-top/OnPage', { nogl: true, width: 320 }); await to(n, 900); ok('320 px: the page is no wider', await n.evaluate(() => document.scrollingElement.scrollWidth <= innerWidth)); await n.done()
  }
  const jobs = [page, keys, boxes, rest]
  await Promise.all([0, 1].map(async () => { for (let j; (j = jobs.shift()); ) await j() }))
}
