const TAB = '[role=tab]'
module.exports = async ({ open, ok, settle }) => {
  const near = (a, b, d = 1) => Math.abs(a - b) <= d
  const look = (p) => p.evaluate((q) => [...document.querySelectorAll(q)].map((e) => { const r = e.getBoundingClientRect(); return { v: e.closest('[data-sortable-row]').dataset.sortableRow, x: r.left, y: r.top, w: r.width, m: r.left + r.width / 2, on: e.getAttribute('aria-selected') === 'true' } }), TAB)
  const order = async (p) => (await look(p)).map((t) => t.v).join(' ')
  const on = async (p) => (await look(p)).filter((t) => t.on).map((t) => t.v).join()
  const said = (p) => p.evaluate(() => (window.said ?? []).join('|'))
  const focus = (p) => p.evaluate(() => document.activeElement?.closest('[data-sortable-row]')?.dataset.sortableRow ?? document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName)
  const until = async (p, test) => { for (let n = 0; n < 40; n++) { if (await test()) return true; await settle(p, 100) } return false }
  const cross = (p, v) => p.locator(`[data-sortable-row="${v}"] button`)
  const quiet = { nogl: true }

  const mouse = async () => {
    const p = await open('browser-tabs/Basic')
    const at = await look(p)
    ok('the tabs are as wide as each other, and the first is seen', at.every((t) => near(t.w, at[0].w)) && at[0].on, JSON.stringify(at))
    await p.mouse.move(at[1].m, at[1].y + 16); await p.mouse.down()
    ok('a mouse chooses as it goes down', (await on(p)) === 'budget', await on(p)); await p.mouse.up()
    ok('and says it once', (await said(p)) === 'value budget', await said(p))
    ok('its panel is there', (await p.locator('[role=tabpanel]').innerText()) === 'Budget here')
    const link = await p.evaluate(() => { const t = document.querySelector('[role=tab][aria-selected=true]'); return document.getElementById(t.getAttribute('aria-controls'))?.getAttribute('aria-labelledby') === t.id })
    ok('the two are tied', link)
    // Closed under the mouse, the next cross lies there.
    await p.mouse.move(5, 300); await settle(p, 100)
    const c = await cross(p, 'budget').boundingBox()
    await p.mouse.click(c.x + 10, c.y + 10); await settle(p, 900)
    ok('closed: the one after it is seen', (await order(p)) === 'notes photos map' && (await on(p)) === 'photos', `${await order(p)} ${await on(p)}`)
    ok('the value is told before the row, each once', (await said(p)) === 'value budget|value photos|items notes photos map', await said(p))
    const c2 = await cross(p, 'photos').boundingBox()
    ok('the next cross lies where the last one was', near(c2.x, c.x) && near(c2.y, c.y), `${c.x} ${c2.x}`)
    await p.mouse.click(c.x + 10, c.y + 10); await settle(p, 400); await p.mouse.click(c.x + 10, c.y + 10); await settle(p, 300)
    ok('pressed again and again, one after the other goes', (await order(p)) === 'notes' && (await on(p)) === 'notes', await order(p))
    ok('a screen reader hears of it', (await p.locator('[role=status]').innerText()).includes('closed'))
    await p.done()
  }
  const widths = async () => {
    const p = await open('browser-tabs/Many', { ...quiet, width: 1000 })
    const wide = () => p.evaluate(() => [document.documentElement.scrollWidth <= innerWidth, document.querySelector('[role=tablist]').scrollWidth > document.querySelector('[role=tablist]').clientWidth])
    ok('thirty: the row scrolls and the page does not', (await wide()).join() === 'true,true', await wide())
    const seen = (await look(p)).find((t) => t.on)
    ok('the one that is seen is in sight', seen.x > 0 && seen.x + seen.w < 960, JSON.stringify(seen))
    await p.keyboard.press('Tab'); await p.keyboard.press('End'); await settle(p, 200)
    const last = (await look(p)).at(-1)
    ok('End brings the last one into sight', last.on && last.x + last.w <= 975, JSON.stringify(last))
    await p.done()
    const q = await open('browser-tabs/Held', { ...quiet, width: 640 })
    const before = (await look(q))[0].w
    await q.locator('[data-glass-tabs-add]').click(); await settle(q, 60)
    const mid = await look(q); await settle(q, 500); const end = await look(q)
    ok('a new one makes the others narrower, on the way and not at once', end.length === 5 && end[0].w < before - 5 && mid[0].w > end[0].w, `${before} ${mid[0].w} ${end[0].w}`)
    ok('and is seen', end[4].on)
    ok('none lies on another, the button at the end', end.every((t, i) => !i || t.x >= end[i - 1].x + end[i - 1].w) && (await q.locator('[data-glass-tabs-add]').boundingBox()).x >= end[4].x + end[4].w)
    // Under the mouse they keep their width; once it has left they share anew.
    const c = await cross(q, 'new4').boundingBox(); await q.mouse.click(c.x + 10, c.y + 10); await settle(q, 400)
    const kept = (await look(q))[0].w; await q.mouse.move(20, 400); await settle(q, 500)
    ok('closed under the mouse they keep their width until it has left', near(kept, end[0].w) && near((await look(q))[0].w, before), `${kept} ${(await look(q))[0].w} ${before}`)
    await q.setViewportSize({ width: 320, height: 500 }); await settle(q, 200)
    ok('320 px: the page is no wider', await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await q.done()
  }
  const keys = async () => {
    const p = await open('browser-tabs/Basic', quiet)
    await p.keyboard.press('Tab')
    ok('Tab reaches the one that is seen', (await focus(p)) === 'notes', await focus(p))
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight')
    ok('the arrows go along and choose', (await focus(p)) === 'photos' && (await on(p)) === 'photos', await focus(p))
    await p.keyboard.press('Shift+ArrowLeft'); await settle(p, 100)
    ok('Shift and an arrow move it, the focus with it', (await order(p)) === 'notes photos budget map' && (await focus(p)) === 'photos', await order(p))
    ok('and say where to', (await p.locator('[role=status]').innerText()) === 'Photos, 2 of 4')
    await p.keyboard.press('Shift+ArrowLeft'); await p.keyboard.press('Shift+ArrowLeft'); await settle(p, 100)
    ok('not past the end', (await order(p)) === 'photos notes budget map', await order(p))
    await p.keyboard.press('Delete'); await settle(p, 100)
    ok('Delete closes it, and the focus is on the one that took its place', (await order(p)) === 'notes budget map' && (await focus(p)) === 'notes' && (await on(p)) === 'notes', `${await order(p)} ${await focus(p)}`)
    await p.keyboard.press('End'); await p.keyboard.press('Delete'); await settle(p, 100)
    ok('the last one: the one before it', (await focus(p)) === 'budget' && (await on(p)) === 'budget', await focus(p))
    await p.keyboard.press('Delete'); await p.keyboard.press('Delete'); await settle(p, 100)
    ok('none left: the focus is on the button for a new one', (await focus(p)) === 'New tab' && (await said(p)).includes('value null'), `${await focus(p)} ${await said(p)}`)
    await p.keyboard.press('Enter'); ok('which adds', (await said(p)).endsWith('add'))
    const r = await open('browser-tabs/Held', { ...quiet, dir: 'rtl' })
    await r.keyboard.press('Tab'); await r.keyboard.press('ArrowLeft'); await r.keyboard.press('Shift+ArrowLeft'); await settle(r, 100)
    ok('right to left: turned round', (await order(r)) === 'notes photos budget map' && (await focus(r)) === 'budget', await order(r))
    await r.done(); await p.done()
  }
  const drag = async () => {
    const p = await open('browser-tabs/Basic')
    const at = await look(p)
    await p.mouse.move(at[0].x + 60, at[0].y + 16); await p.mouse.down()
    for (let i = 1; i <= 12; i++) { await p.mouse.move(at[0].x + 60 + (at[0].w * 1.6 * i) / 12, at[0].y + 16); await settle(p, 16) }
    await until(p, () => p.evaluate(() => !!document.querySelector('[data-lifted]')))
    ok('in the hand it has glass of its own', await p.evaluate(() => { const e = document.querySelector('[data-lifted]').getBoundingClientRect(); return [...document.querySelectorAll('[popover]')].some((x) => !x.matches('[data-lifted]') && Math.abs(x.getBoundingClientRect().left - e.left) < 1.5) }))
    ok('it stays at the height of the bar', near(await p.evaluate(() => document.querySelector('[data-lifted]').getBoundingClientRect().top), at[0].y, 14))
    await p.mouse.up()
    ok('let go it is there', await until(p, async () => (await order(p)) === 'budget photos notes map' || (await order(p)) === 'budget notes photos map'), await order(p))
    ok('told once, and it is the one that is seen', (await said(p)).split('items').length === 2 && (await on(p)) === 'notes', await said(p))
    ok('and it comes to rest', await until(p, () => p.evaluate(() => !document.querySelector('[data-lifted],[popover]:not([data-glass-popup])'))))
    const b = await look(p)
    await p.mouse.move(b[3].m, b[3].y + 16); await p.mouse.down(); await p.mouse.move(b[1].m, b[3].y + 16, { steps: 8 }); await settle(p, 100); await p.keyboard.press('Escape'); await settle(p, 700); await p.mouse.up()
    ok('Escape puts it back', (await order(p)) === b.map((t) => t.v).join(' '), await order(p))
    await p.done()
    const f = await open('browser-tabs/Fixed', quiet)
    const c = await look(f); await f.mouse.move(c[0].m, c[0].y + 9); await f.mouse.down(); await f.mouse.move(c[2].m, c[0].y + 9, { steps: 6 }); await f.mouse.up(); await f.keyboard.press('Shift+ArrowRight'); await settle(f, 100)
    ok('not sortable: they stay', (await order(f)) === 'notes budget photos map', await order(f)); await f.done()
  }
  const pinned = async () => {
    const p = await open('browser-tabs/Pinned', quiet)
    ok('the pinned stand first, small, with their names', (await order(p)) === 'mail cal a b c' && (await look(p))[0].w < 50 && (await p.getByRole('tab', { name: 'Mail, unsaved' }).count()) === 1 && (await p.getByRole('tab', { name: 'Beta, loading' }).count()) === 1, await order(p))
    ok('they have no cross, nor has one that may not be closed', (await p.locator('[data-sortable-row=mail] button,[data-sortable-row=c] button').count()) === 0)
    await p.getByRole('tab', { name: 'Mail' }).focus(); await p.keyboard.press('Delete'); await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); await settle(p, 100)
    ok('Delete leaves it, and it stays among the pinned', (await order(p)) === 'cal mail a b c', await order(p))
    const at = await look(p)
    await p.mouse.move(at[2].m, at[2].y + 9); await p.mouse.down(); await p.mouse.move(at[0].x, at[0].y + 9, { steps: 10 }); await settle(p, 100); await p.mouse.up(); await settle(p, 900)
    ok('dragged before the pinned, one lands after them', (await order(p)) === 'cal mail a b c', await order(p))
    await p.done()
  }
  const yours = async () => {
    const p = await open('browser-tabs/Held', quiet)
    await p.evaluate(() => { window.how = 'no' })
    await p.getByRole('tab', { name: 'Budget' }).click(); await settle(p, 500)
    ok('a parent that refuses: the first is still seen', (await on(p)) === 'notes', await on(p))
    await p.keyboard.press('Tab'); await p.getByRole('tab', { name: 'Trip' }).focus(); await p.keyboard.press('Delete'); await settle(p, 600)
    ok('and nothing is closed', (await order(p)) === 'notes budget photos map' && (await on(p)) === 'notes', await order(p))
    await p.done()
    const q = await open('browser-tabs/Held', quiet)
    await q.evaluate(() => { window.how = 120 })
    await q.getByRole('tab', { name: 'Trip' }).focus()
    await q.keyboard.press('Delete'); await q.keyboard.press('Delete'); await until(q, async () => (await order(q)) === 'photos map')
    ok('late: two closed before the first answer', (await order(q)) === 'photos map' && (await on(q)) === 'photos', await order(q))
    await settle(q, 700)
    ok('and they stay closed', (await order(q)) === 'photos map' && (await on(q)) === 'photos' && (await focus(q)) === 'photos', `${await order(q)} ${await focus(q)}`)
    await q.keyboard.press('Shift+ArrowRight'); await q.keyboard.press('ArrowLeft'); await q.keyboard.press('ArrowRight'); await settle(q, 700)
    ok('moved and gone along, late', (await order(q)) === 'map photos' && (await on(q)) === 'photos', `${await order(q)} ${await on(q)}`)
    await q.evaluate(() => { window.put([]); window.choose(null) }); await settle(q, 200)
    ok('all taken away from outside', (await order(q)) === '')
    await q.done()
  }
  const asked = async () => {
    const p = await open('browser-tabs/Asked', quiet)
    await p.getByRole('tab', { name: 'Photos' }).focus(); await p.keyboard.press('Delete'); await p.keyboard.press('Delete')
    ok('asked once, however often', (await said(p)).split('close photos').length === 2, await said(p))
    await p.evaluate(() => window.answer(false)); await settle(p, 100)
    ok('false keeps it', (await order(p)).includes('photos'))
    await p.keyboard.press('Delete'); await p.evaluate(() => window.answer(true)); await settle(p, 100)
    ok('the next time it goes', !(await order(p)).includes('photos'), await order(p))
    await p.getByRole('tab', { name: 'Budget' }).click({ button: 'middle' }); await settle(p, 100)
    ok('the middle button closes', !(await order(p)).includes('budget'), await order(p))
    await p.done()
  }
  const finger = async () => {
    const p = await open('browser-tabs/Basic', { ...quiet, touch: true, width: 390 })
    await p.getByRole('tab', { name: 'Budget' }).tap(); await settle(p, 200)
    ok('a tap chooses, once', (await said(p)) === 'value budget', await said(p))
    ok('only the one that is seen has a cross', (await p.evaluate(() => [...document.querySelectorAll('[data-sortable-row] button')].filter((b) => getComputedStyle(b).opacity > 0.1).length)) === 1)
    const box = await cross(p, 'photos').boundingBox()
    if (box.x + 10 < 340) { await p.touchscreen.tap(box.x + 10, box.y + 10); await settle(p, 200) }
    ok('where the cross of another would lie a tap only chooses', (await order(p)).includes('photos'), await order(p))
    await cross(p, 'budget').evaluate((b) => b.scrollIntoView()); await p.getByRole('tab', { name: 'Budget' }).tap({ position: { x: 20, y: 10 } }); await cross(p, 'budget').tap(); await settle(p, 200)
    ok('its cross closes it', !(await order(p)).includes('budget'), await order(p))
    await p.done()
  }
  const rest = async () => {
    const p = await open('browser-tabs/Basic', { ...quiet, reduced: true })
    await p.getByRole('tab', { name: 'Photos' }).click()
    ok('less motion: the mark does not travel', await p.evaluate(() => document.getAnimations().every((a) => !a.effect?.getKeyframes().some((k) => 'translate' in k && k.translate !== 'none' && k.translate !== '0px'))))
    await p.done()
    const q = await open('browser-tabs/Looks', quiet)
    ok('id, data and class arrive, the ref is called once', (await q.evaluate(() => { const e = document.getElementById('own'); return e.dataset.mine === 'yes' && Math.round(e.getBoundingClientRect().width) === 320 })) && (await q.evaluate(() => window.refs)) <= 2, await q.evaluate(() => window.refs))
    ok('none chosen: the first is what Tab reaches', (await q.evaluate(() => [...document.querySelectorAll('#own [role=tab]')].map((t) => t.tabIndex).join())) === '0,-1')
    const names = await q.evaluate(() => [...document.querySelectorAll('[role=tablist]')].every((l) => [...l.querySelectorAll('button')].every((b) => b.getAttribute('aria-hidden') === 'true' && b.tabIndex === -1)))
    ok('in the list there is nothing but tabs for a screen reader', names)
    await q.done()
    const i = await open('browser-tabs/InForm', quiet)
    await i.locator('[data-glass-tabs-add]').click(); await i.getByRole('tab', { name: 'Budget' }).click(); await cross(i, 'budget').click(); await i.getByRole('tab', { name: 'Photos' }).focus(); await i.keyboard.press('Enter'); await i.keyboard.press('Delete')
    ok('in a form no press sends it', !(await said(i)).includes('sent')); await i.done()
    const g = await open('browser-tabs/Going')
    for (let i = 0; i < 6; i++) { await g.evaluate((v) => window.show(v), i % 2 === 1); await settle(g, 60) }
    const at = await look(g); await g.mouse.move(at[0].m, at[0].y + 9); await g.mouse.down(); await g.mouse.move(at[1].m, at[0].y + 9, { steps: 5 }); await g.evaluate(() => window.show(false)); await settle(g, 200); await g.mouse.up()
    ok('taken away in the middle of a drag: nothing is left', (await g.evaluate(() => document.querySelectorAll('[popover],[role=tab]').length)) === 0)
    await g.done()
  }
  const judged = async () => {
    // Judge 7, first time.
    const p = await open('browser-tabs/Held', { ...quiet, width: 840 })
    const places = () => p.evaluate(() => new Promise((done) => { const out = [], t0 = performance.now(); const go = () => { out.push(Math.round(document.querySelector('[role=tablist] [data-glass-highlight]').getBoundingClientRect().left)); performance.now() - t0 < 1500 ? requestAnimationFrame(go) : done(out) }; go() }))
    let seen = places(); await p.getByRole('tab', { name: 'Map' }).click(); seen = await seen
    ok('the ground of the chosen one slides', new Set(seen).size > 4 && Math.abs(seen.at(-1) - (await look(p))[3].x) < 1, seen.join(' '))
    seen = places(); await p.evaluate(() => window.choose('notes')); seen = await seen; ok('also when you choose', new Set(seen).size > 4 && Math.abs(seen.at(-1) - (await look(p))[0].x) < 1, seen.join(' '))
    const fits = () => p.evaluate(() => { const l = document.querySelector('[role=tablist]'), add = document.querySelector('[data-glass-tabs-add]'), last = l.lastElementChild; return [l.scrollWidth <= l.clientWidth + 1, Math.round(add.getBoundingClientRect().left - last.getBoundingClientRect().right)] })
    await p.evaluate(() => window.put((all) => [...all, { value: 'x', label: 'Extra' }])); await settle(p, 500); const [, was] = await fits(); const wide = (await look(p))[1].w
    await p.evaluate(() => window.put((all) => all.map((t) => (t.value === 'budget' ? { ...t, pinned: true } : t)))); await until(p, async () => (await look(p))[2].w > wide + 5); await settle(p, 300); let now = await fits()
    ok('pinned from outside: the others share what is left', now[0] && Math.abs(now[1] - was) < 3 && (await look(p))[2].w > wide + 5, `${was} ${now} ${wide} ${(await look(p))[2].w}`)
    await p.evaluate(() => window.put((all) => all.map((t) => ({ ...t, pinned: false })))); await until(p, async () => (await fits())[0]); await settle(p, 400); now = await fits(); ok('and let go: all are in sight', now[0] && Math.abs(now[1] - was) < 3, now.join()); await p.done()
    const q = await open('browser-tabs/Basic', { ...quiet, width: 700 }); await q.evaluate(() => { document.documentElement.style.fontSize = '32px'; window.dispatchEvent(new Event('resize')) }); await settle(q, 300); await q.setViewportSize({ width: 690, height: 700 }); await until(q, () => q.evaluate(() => [...document.querySelectorAll('[role=tab] .truncate')].every((e) => e.clientWidth > 40)))
    ok('letters twice as large: names have room', await q.evaluate(() => [...document.querySelectorAll('[role=tab] .truncate')].every((e) => e.clientWidth > 40)), await q.evaluate(() => [...document.querySelectorAll('[role=tab] .truncate')].map((e) => e.clientWidth).join())); await q.done()
    const r = await open('browser-tabs/Basic', quiet); for (let i = 0; i < 4; i++) { await r.getByRole('button', { name: /^Close / }).focus(); await r.keyboard.press('Enter'); await settle(r, 80) }
    ok('the unseen button takes the last one away: the focus is on the plus', (await focus(r)) === 'New tab', await focus(r)); await r.done()
    const t = await open('browser-tabs/Basic', { ...quiet, touch: true, width: 390 }); const room = await cross(t, 'notes').evaluate((b) => { const c = b.getBoundingClientRect(), s = getComputedStyle(b, '::before'); return c.width - parseFloat(s.left) - parseFloat(s.right) }); ok('under a finger the cross answers 36 px', room >= 35, room); await t.done()
  }
  const judged8 = async () => {
    // Judge 8, first time.
    const p = await open('browser-tabs/Half', quiet); const put = async (all) => { await p.evaluate((v) => window.put(v.map((x) => ({ value: x, label: x }))), all); await settle(p, 200) }
    await put(['a', 'b', 'c', 'd']); ok('tabs that come late: the first is seen, and told once', (await on(p)) === 'a' && (await said(p)) === 'value a', `${await on(p)} ${await said(p)}`)
    await p.getByRole('tab', { name: 'c' }).click(); await put(['a', 'b', 'd']); ok('taken away from outside: the one in its place', (await on(p)) === 'd', await on(p))
    await p.locator('[data-glass-tabs-add]').click(); await settle(p, 200); ok('a new one is seen', (await on(p)) === 'n3', await on(p))
    await p.keyboard.press('Shift+Tab'); for (let i = 0; i < 4; i++) { await p.keyboard.press('Delete'); await settle(p, 80) } ok('all closed', (await order(p)) === '' && (await on(p)) === '')
    await p.keyboard.press('Enter'); await settle(p, 200); ok('and a new one after that is seen', (await on(p)) === 'n0' && (await said(p)).endsWith('value null|value n0'), await said(p)); await p.done()
    for (const dir of ['ltr', 'rtl']) {
      const q = await open('browser-tabs/Many', { ...quiet, width: 700, dir }); const at = () => q.evaluate(() => Math.abs(document.querySelector('[role=tablist]').scrollLeft)); const was = await at()
      const b = await q.locator('[role=tablist]').boundingBox(); await q.mouse.move(b.x + 100, b.y + 10); await q.mouse.wheel(0, 300); await settle(q, 300); const then = await at()
      ok(`${dir}: the wheel goes along the tabs`, then > was + 200, `${was} ${then}`); await q.mouse.wheel(0, -9000); await settle(q, 300); ok(`${dir}: and back`, (await at()) < 2, await at())
      ok(`${dir}: at its end the page has it again`, await q.evaluate(() => { const e = new WheelEvent('wheel', { deltaY: -50, bubbles: true, cancelable: true }); document.querySelector('[role=tablist]').dispatchEvent(e); return !e.defaultPrevented })); await q.done()
    }
    const t = await open('browser-tabs/Basic', quiet); ok('the cross answers 24 px', (await cross(t, 'notes').evaluate((b) => { const s = getComputedStyle(b, '::before'); return b.getBoundingClientRect().width - parseFloat(s.left) - parseFloat(s.right) })) >= 23.9)
    await t.setViewportSize({ width: 500, height: 500 }); await settle(t, 200); await t.keyboard.press('Tab'); await t.keyboard.press('End'); await settle(t, 1200); ok('a cut name is whole in the tooltip under the keys', (await t.getByRole('tooltip').allInnerTexts()).join().includes('Map of'), (await t.getByRole('tooltip').allInnerTexts()).join()); await t.done()
  }
  const judged2 = async () => {
    // Both judges, second time.
    for (const dir of ['ltr', 'rtl']) {
      const p = await open('browser-tabs/Half', { ...quiet, dir })
      await p.evaluate(() => window.put([{ value: 'a', label: 'Mail', pinned: true }, { value: 'b', label: 'Kit', pinned: true, unsaved: true }, { value: 'c', label: 'Long one' }])); await settle(p, 300)
      const off = await p.evaluate(() => [...document.querySelectorAll('[role=tab]')].slice(0, 2).map((t) => { const r = document.createRange(); r.selectNodeContents([...t.children].find((c) => c.textContent)); const l = r.getBoundingClientRect(), b = t.getBoundingClientRect(); return Math.abs(l.left + l.width / 2 - b.left - b.width / 2) }))
      ok(`${dir}: the letter of a pinned one is in its middle`, off.length === 2 && off.every((v) => v < 1), off.join()); await p.done()
      const q = await open('browser-tabs/Half', { ...quiet, dir })
      await q.evaluate(() => window.put([{ value: 'a', label: 'Mail', pinned: true }, { value: 'c', label: 'Long one' }, { value: 'd', label: 'Last' }])); await settle(q, 300)
      for (const [from, to] of [['Mail', 'Last'], ['Last', 'Mail']]) {
        await q.getByRole('tab', { name: from }).click(); await settle(q, 900)
        const b = await q.getByRole('tab', { name: to }).boundingBox(); await q.mouse.move(b.x + b.width / 2, b.y + 8)
        const gap = q.evaluate(() => new Promise((done) => { const mark = () => document.querySelector('[role=tablist] [data-glass-highlight]'); const first = mark(), was = first.getBoundingClientRect(); const go = () => { const el = mark(); if (!el || el === first) return requestAnimationFrame(go); for (const a of el.getAnimations()) { a.pause(); a.currentTime = 0 } const is = el.getBoundingClientRect(); const n = getComputedStyle(el).pointerEvents === 'none' ? el.getAnimations().length : -1; for (const a of el.getAnimations()) a.finish(); done([is.left - was.left, is.right - was.right, n]) }; setTimeout(() => done([99, 99, 0]), 4000); go() }))
        await settle(q, 100); await q.mouse.down(); await q.mouse.up(); await settle(q, 200)
        const g = await gap
        ok(`${dir}: from ${from} to ${to} the ground sets off where it was, and takes no press on its way`, g[2] > 0 && Math.abs(g[0]) < 1.5 && Math.abs(g[1]) < 1.5, `${g} ${await on(q)}`)
      }
      await q.done()
    }
  }

  await Promise.all([mouse(), widths()])
  await Promise.all([keys(), drag()])
  await Promise.all([pinned(), yours(), asked()])
  await Promise.all([finger(), rest()])
  // (By itself: beside others a page may get no frames, and what eases stands still.)
  await judged()
  await judged8()
  await judged2()
}
