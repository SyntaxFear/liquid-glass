module.exports = async ({ open, ok, settle }) => {
  const S = (n) => `share-sheet/${n}`, D = '[role=dialog]'
  const says = (p) => p.evaluate(() => (window.said ?? []).splice(0).join())
  const up = async (n, o = {}) => { const p = await open(S(n), { nogl: true, ...o }); await p.getByRole('button', { name: 'Share' }).click(); await p.waitForSelector(`${D}[data-open]`); await settle(p, 700); return p }
  const gone = (p) => p.waitForSelector(D, { state: 'detached', timeout: 3000 }).then(() => true, () => false)
  const there = (p) => p.locator(`${D}[data-open]`).count()
  const T = (p, name) => p.locator(D).getByRole('button', { name, exact: true })
  const status = (p) => p.locator(`${D} [role=status]`).textContent()
  const focus = (p) => p.evaluate(() => document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName)

  const mouse = async () => {
    const p = await up('Basic'); await says(p)
    ok('named by what is shared, and described by its address', (await p.locator(D).getAttribute('aria-labelledby')) && (await p.getByRole('dialog', { name: 'Harbour walk' }).count()) === 1 && (await p.locator(`${D} p`).first().textContent()) === '/walks/harbour')
    await T(p, 'Off').click({ force: true }); await T(p, 'Off row').click({ force: true }); ok('off: nothing runs, the sheet stays', (await says(p)) === '' && (await there(p)) === 1)
    await T(p, 'Kwame Mensah').click(); ok('a press runs it and closes the sheet', (await gone(p)) && (await says(p)) === 'kwame,close imperative', 'x'); ok('the focus goes back', (await focus(p)) === 'Share', await focus(p))
    await p.getByRole('button', { name: 'Share' }).click(); await settle(p, 600); await T(p, 'Print').click(); ok('a row does the same', (await gone(p)) && /print/.test(await says(p)))
    await p.getByRole('button', { name: 'Share' }).click(); await settle(p, 600); await T(p, 'Close').click(); ok('the cross closes', await gone(p)); await p.getByRole('button', { name: 'Share' }).click(); await settle(p, 600); await p.mouse.click(500, 20); ok('a press beside it closes', await gone(p)); await p.done()
  }
  const keys = async () => {
    for (const dir of ['ltr', 'rtl']) {
      const p = await open(S('Basic'), { nogl: true, dir }), [on, back] = dir === 'rtl' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft']
      await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await settle(p, 800); const f = [await focus(p)]
      for (const k of [on, on, on, on, back, 'Home', 'End']) { await p.keyboard.press(k); f.push(await focus(p)) }
      ok(`${dir}: the first target has the focus, the arrows go along the row`, f.join().replace(/AB|KM/g, '') === 'Ana Beridze,Kwame Mensah,Off,Notes,Ana Beridze,Notes,Ana Beridze,Notes', f.join())
      await p.keyboard.press('Tab'); ok('one stop for the row', /Copy link/.test(await focus(p)), await focus(p)); await p.keyboard.press('Shift+Tab'); ok('entered where it was left', (await focus(p)) === 'Notes'); await says(p)
      await p.keyboard.press('Home'); await p.keyboard.press('ArrowRight'); if (dir === 'ltr') await p.keyboard.press('ArrowRight'); if (dir === 'rtl') { await p.keyboard.press('ArrowRight') } await p.keyboard.press('Enter'); ok(`${dir}: Enter on one that is off does nothing`, (await says(p)) === '' && (await there(p)) === 1, await focus(p))
      await p.keyboard.press('End'); await p.keyboard.press('Space'); ok('Space chooses', (await gone(p)) && /^notes/.test(await says(p)) && (await focus(p)) === 'Share')
      await p.keyboard.press('Enter'); await settle(p, 600); await p.keyboard.press('Escape'); ok('Escape closes, the focus is back', (await gone(p)) && (await focus(p)) === 'Share'); await p.done()
    }
  }
  const sends = async () => {
    const p = await up('Sends'); await says(p); const ana = T(p, 'Ana'), omar = T(p, 'Omar')
    await ana.click(); await settle(p, 80); ok('for a moment nothing says that it runs', (await ana.getAttribute('aria-busy')) === null); await omar.click(); ok('one at a time', (await says(p)) === 'ana')
    await settle(p, 250); ok('then it is busy, the others hold still, and it is said', (await ana.getAttribute('aria-busy')) === 'true' && (await omar.getAttribute('aria-disabled')) === 'true' && (await status(p)) === 'Sending', await status(p))
    await p.evaluate(() => window.done()); ok('done: it closes', (await gone(p)) && (await says(p)) === 'close imperative')
    await p.getByRole('button', { name: 'Share' }).click(); await settle(p, 600); await T(p, 'Omar').click(); await settle(p, 250); await p.evaluate(() => window.fail()); await settle(p, 100)
    ok('failed: it stays, says so under the name and once aloud', (await there(p)) === 1 && (await p.getByRole('button', { name: 'Omar, Not sent' }).count()) === 1 && (await status(p)) === 'Not sent' && (await T(p, 'Ana').getAttribute('aria-disabled')) === null)
    await p.getByRole('button', { name: 'Omar, Not sent' }).click(); await settle(p, 40); ok('a press tries again', (await T(p, 'Omar').count()) === 1); await p.evaluate(() => window.done()); ok('and it goes', await gone(p)); await says(p)
    // Shut by hand while it runs, and opened again: that one is not the old press's to close.
    await p.getByRole('button', { name: 'Share' }).click(); await settle(p, 600); await T(p, 'Ana').click(); await settle(p, 20); await p.keyboard.press('Escape'); await settle(p, 30); await p.getByRole('button', { name: 'Share' }).click({ force: true }).catch(() => {}); await settle(p, 500); if (!(await there(p))) await p.getByRole('button', { name: 'Share' }).click(); await settle(p, 300); await p.evaluate(() => window.done()); await settle(p, 500); ok('an old answer closes no new sheet', (await there(p)) === 1)
    await says(p); await T(p, 'Stays').click(); await settle(p, 200); ok('preventDefault keeps it open', (await says(p)) === 'stays' && (await there(p)) === 1)
    await T(p, 'Export').click(); await settle(p, 300); await p.evaluate(() => window.fail()); await settle(p, 100); ok('a row says that it failed, too', /Not done/.test(await p.locator(`${D} li`).last().textContent())); await p.done()
    const q = await up('Again'); await T(q, 'Ana').click(); await settle(q, 260); const at = await T(q, 'Ana').boundingBox(); await q.evaluate(() => window.again()); await settle(q, 80); ok('other people meanwhile: the busy one stays busy', (await T(q, 'Ana').getAttribute('aria-busy')) === 'true' && (await q.getByRole('dialog', { name: 'Menu 1' }).count()) === 1, JSON.stringify(at)); await q.evaluate(() => window.done()); ok('and it closes', await gone(q)); await q.done()
    const g = await up('Again'); await T(g, 'Omar').click(); await settle(g, 260); await g.evaluate(() => window.again()); await settle(g, 80); ok('the busy one is taken away: the others can be chosen when it is done', (await T(g, 'Omar').count()) === 0); await g.evaluate(() => window.fail()); await settle(g, 100); await T(g, 'Ana').click(); await g.evaluate(() => window.done()); ok('one of them goes', await gone(g)); await g.done()
  }
  const links = async () => {
    const p = await up('Links'); const l = await p.evaluate(() => [...document.querySelectorAll('[role=dialog] a')].map((a) => [a.textContent, a.getAttribute('href'), a.target, a.rel, a.getAttribute('aria-disabled')].join(' ')))
    ok('a link beside the page, a mail in place, one that is off nowhere', l[0] === 'Site https://elsewhere.test/share _blank noopener noreferrer ' && l[1] === 'Mail mailto:a@b.test   ' && l[2] === 'OLOff link    true' && l[3] === 'Page #page   ', JSON.stringify(l))
    await p.evaluate(() => addEventListener('click', (e) => { const a = e.target.closest?.('a'); if (a) { (window.said ??= []).push(e.defaultPrevented ? 'held' : 'goes ' + a.getAttribute('href')); e.preventDefault() } }))
    await p.getByRole('link', { name: 'Mail' }).click(); await settle(p, 100); ok('preventDefault: it neither opens nor closes', (await says(p)) === 'mail,held' && (await there(p)) === 1); await p.getByRole('link', { name: 'Off link' }).click({ force: true }); await settle(p, 60); ok('one that is off does nothing', !/offlink/.test(await says(p)) && (await there(p)) === 1)
    await p.getByRole('link', { name: 'Site' }).click(); ok('a link opens and the sheet closes', (await gone(p)) && (await says(p)) === 'site,goes https://elsewhere.test/share'); await p.done()
  }
  const copies = async () => {
    const p = await up('Basic'); await says(p); await p.evaluate(() => { window.clip = []; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => void window.clip.push(t) } }) })
    await T(p, 'Copy link').click(); await settle(p, 100); const word = () => p.evaluate(() => document.querySelector('[role=dialog] li button').innerText.trim())
    ok('copies the whole address, says so, and stays', /^http:\/\/127.*\/walks\/harbour$/.test(await p.evaluate(() => window.clip[0])) && (await status(p)) === 'Copied' && (await there(p)) === 1 && /^copied http/.test(await says(p))); await settle(p, 400); ok('on itself, too; its name stays', /Copied/.test(await word()) && (await T(p, 'Copy link').count()) === 1, await word())
    await settle(p, 2200); ok('and goes back', /^Copy link/.test(await word()) && (await status(p)) === '', await word())
    await p.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('no') }; document.execCommand = () => false }); await T(p, 'Copy link').click(); await settle(p, 100); ok('not allowed: it says that, never Copied', (await status(p)) === 'Not copied'); await p.done()
  }
  const native = async () => {
    const stub = (p, how) => p.evaluate((how) => { Object.assign(navigator, {}); navigator.canShare = (d) => !(how === 'nofiles' && d.files); navigator.share = async (d) => { window.said = [JSON.stringify({ ...d, files: d.files?.length })]; if (how === 'abort') throw new DOMException('x', 'AbortError'); if (how === 'fail') throw new Error('x') } }, how)
    const go = async (n, how) => { const p = await open(S(n), { nogl: true }); if (how) await stub(p, how); await p.getByRole('button', { name: 'Share' }).click(); await settle(p, 700); return p }
    let p = await go('Native'); ok('no share sheet of the device’s: no More', (await T(p, 'More').count()) === 0); await p.done()
    p = await go('Native', 'ok'); await T(p, 'More').click(); ok('all of it is handed over, and this one closes', await gone(p)); const s = await says(p); ok('with the whole address', /"title":"Menu","text":"Three courses","url":"http:\/\/127[^"]*\/menu"/.test(s), s); await p.done()
    p = await go('Native', 'abort'); await T(p, 'More').click(); await settle(p, 400); ok('closed there without sending: this one stays, no failure', (await there(p)) === 1 && (await T(p, 'More').count()) === 1); await p.done()
    p = await go('Native', 'fail'); await T(p, 'More').click(); await settle(p, 400); ok('failed: said', (await p.getByRole('button', { name: 'More, Not sent' }).count()) === 1); await p.done()
    p = await go('NativeFiles', 'ok'); await T(p, 'More').click(); await gone(p); const f = await says(p); ok('files go alone, without the page’s address', /"files":1/.test(f) && !/url/.test(f), f); await p.done()
    p = await go('NativeFiles', 'nofiles'); ok('a device that takes no files: no More', (await T(p, 'More').count()) === 0); await p.done()
  }
  const kept = async () => {
    const p = await up('Refusing'); await says(p); await T(p, 'Kwame Mensah').click(); await settle(p, 400); ok('a parent that refuses: it runs, and the sheet stays', (await there(p)) === 1 && (await says(p)) === 'kwame,close imperative'); await p.evaluate(() => (window.yes = true)); await T(p, 'Kwame Mensah').click(); ok('and goes when it agrees', await gone(p)); await p.done()
    const s = await up('RefusingLater'); await T(s, 'Ana').click(); await settle(s, 260); await s.evaluate(() => window.done()); await settle(s, 800); ok('a parent that refuses after the answer: nothing stays busy', (await T(s, 'Ana').getAttribute('aria-busy')) === null && (await there(s)) === 1); await T(s, 'Ana').click(); await s.evaluate(() => ((window.yes = true), window.done())); ok('and it can be pressed again', await gone(s)); await s.done()
    const l = await up('Late'); await T(l, 'Notes').click(); ok('a parent that answers late', await gone(l)); await l.done()
    const f = await up('InForm'); await T(f, 'Copy link').click(); await T(f, 'Print').click(); await gone(f); ok('it sends no form', !/submit/.test(await says(f))); await f.locator('input').press('Enter'); ok('a field around it still does', /submit/.test(await says(f))); await f.done()
    const d = await open(S('InDialog'), { nogl: true }); await d.getByRole('button', { name: 'Dialog' }).click(); await settle(d, 700); await d.getByRole('button', { name: 'Share' }).click(); await settle(d, 800); await d.keyboard.press('Escape'); await settle(d, 600); ok('in a Dialog: Escape closes the sheet alone', (await d.getByRole('dialog', { name: 'Outer' }).count()) === 1 && (await d.getByRole('dialog', { name: 'Harbour walk' }).count()) === 0 && (await focus(d)) === 'Share')
    await d.getByRole('button', { name: 'Share' }).click(); await settle(d, 800); await T(d, 'Notes').click(); await settle(d, 600); ok('and a press, too', (await d.getByRole('dialog', { name: 'Outer' }).count()) === 1); await d.done()
  }
  const finger = async () => {
    const p = await up('Many', { touch: true, width: 390, height: 844 }), c = await p.context().newCDPSession(p)
    const drag = async (x, y, dx, dy, up = true) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= 12; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / 12, y: y + (dy * i) / 12 }] }); await settle(p, 16) } if (up) await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
    const row = await p.locator(`${D} [role=group]`).boundingBox(), y = row.y + 30, left = () => p.evaluate(() => document.querySelector('[role=dialog] [role=group]').scrollLeft), top = async () => (await p.locator(D).boundingBox()).y, was = await top()
    await drag(300, y, -200, 4); await settle(p, 500); ok('a finger draws the row sideways; the sheet stays and nothing is chosen', (await left()) > 120 && Math.abs((await top()) - was) < 1 && (await there(p)) === 1, [await left(), await top(), was])
    const wide = await p.evaluate(() => document.documentElement.scrollWidth); ok('the page is no wider', wide === 390, wide); const box = await p.locator(D).boundingBox(); ok('the sheet is in the screen, and its rows scroll', box.y > 0 && box.y + box.height <= 844, JSON.stringify(box))
    await drag(200, y, 2, 520); ok('a pull down on a row takes the sheet away', await gone(p)); await p.done()
    const t = await up('Basic', { touch: true, width: 390 }); await says(t); await T(t, 'Notes').tap(); ok('a tap chooses, once', (await gone(t)) && (await says(t)) === 'notes,close imperative'); await t.done()
  }
  const looks = async () => {
    const p = await up('Many', { width: 390, height: 700 }), m = await p.evaluate(() => { const d = document.querySelector('[role=dialog]'), g = d.querySelector('[role=group]'); return { mask: getComputedStyle(g).maskImage, tab: [...g.querySelectorAll('button')].filter((b) => b.tabIndex === 0).length, desc: d.querySelector('p').textContent } }); ok('it fades where it goes on; one tab stop of 200; the address without its https', /gradient/.test(m.mask) && m.tab === 1 && m.desc === 'tide.app/walks/harbour', JSON.stringify(m))
    await p.keyboard.press('End'); await settle(p, 200); const e = await p.evaluate(() => { const b = document.activeElement.getBoundingClientRect(), d = document.querySelector('[role=dialog]').getBoundingClientRect(); return [document.activeElement.textContent, b.right <= d.right && b.left >= d.left] }); ok('End: the last one, in sight', /Person 199/.test(e[0]) && e[1], e); await p.done()
    for (const [w, h] of [[320, 568], [700, 320]]) { const l = await up('Long', { width: w, height: h }); const r = await l.evaluate(() => { const d = document.querySelector('[role=dialog]'), b = d.getBoundingClientRect(), x = d.querySelector('button[aria-label=Close]').getBoundingClientRect(), t = d.querySelector('h2').getBoundingClientRect(); return { in: b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight, page: document.documentElement.scrollWidth, over: t.right > x.left + 1, close: x.top >= b.top } }); ok(`long words in ${w}×${h}: all in the screen, nothing under the cross`, r.in && r.page <= w && !r.over && r.close, JSON.stringify(r)); await l.done() }
    const pr = await up('Basic'), boxes = () => pr.evaluate(() => [document.querySelector('[role=dialog]'), document.querySelector('[data-slot=drawer-backdrop]')].map((e) => e?.getClientRects().length)); const seen = await boxes(); await pr.emulateMedia({ media: 'print' }); const paper = await boxes(); ok('neither the sheet nor its dim is printed', seen.join() === '1,1' && paper.join() === '0,0', [seen, paper].join('|')); await pr.done()
    const ar = await up('Many', { dir: 'rtl' }), way = await ar.evaluate(() => getComputedStyle(document.querySelector('[role=dialog] p bdi')).direction); ok('right to left the address keeps its order', way === 'ltr'); const given = await ar.evaluate(() => { const b = document.querySelector('#first'); return [b?.dataset.mine, window.first === b] }); ok('an id, a mark and a ref of yours arrive', given.join() === 'yes,true', given.join()); await ar.done()
    const c = await up('Sends', { nogl: false, wait: 1500 }); await T(c, 'Omar').click(); await c.evaluate(() => window.fail()); await settle(c, 1500); const red = await c.evaluate(() => getComputedStyle([...document.querySelectorAll('[role=dialog] button span')].find((e) => /Not sent$/.test(e.textContent) && /red/.test(e.className))).color); ok('the failure is red on the glass', /0\.(4|5)\d* 0\.2|rgb\((1[5-9]\d|2\d\d), [0-4]?\d,/.test(red), red); await c.done()
    const r = await open(S('Basic'), { nogl: true, reduced: true }); await r.getByRole('button', { name: 'Share' }).click(); const ys = []; for (let i = 0; i < 12; i++) { ys.push(Math.round((await r.locator(D).boundingBox())?.y ?? -1)); await settle(r, 30) } ok('reduced motion: it stands where it is', new Set(ys.filter((y) => y >= 0)).size === 1, ys); await r.done()
  }
  const only = process.env.JOB?.split(',')
  const jobs = [mouse, keys, sends, links, copies, native, kept, finger, looks].filter((j) => !only || only.includes(j.name))
  await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift()); ) try { await j() } catch (e) { ok(`${j.name}: ran to the end`, false, e.message.slice(0, 400)) } }))
}
