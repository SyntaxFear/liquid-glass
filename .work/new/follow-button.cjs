module.exports = async ({ open, ok, settle }) => {
  const B = '[data-place] button'
  // What the eye reads: the word that is not the invisible measure.
  const at = (p, q = B) => p.evaluate((q) => { const b = document.querySelector(q), face = [...b.querySelectorAll('span')].find((e) => /justify-center/.test(e.className)); const r = b.getBoundingClientRect(); return { on: b.getAttribute('aria-pressed'), word: face?.querySelector('.sr-only')?.textContent ?? face?.textContent ?? '', ink: face && getComputedStyle(face).color, w: Math.round(r.width * 10) / 10, h: r.height } }, q)
  const says = (p) => p.evaluate(() => window.said ?? [])
  const name = async (p, q = B) => (await p.locator(q).first().ariaSnapshot()).trim()
  const next = (p) => p.evaluate(() => document.querySelector('[data-next]').getBoundingClientRect().x)

  const mouse = async () => {
    for (const s of ['Basic', 'Soft']) {
      const p = await open(`follow-button/${s}`, { nogl: true })
      await p.mouse.move(700, 600)
      ok(`${s}: Follow, and named so`, (await at(p)).word === 'Follow' && (await name(p)) === '- button "Follow"', [await at(p), await name(p)].map((x) => JSON.stringify(x)).join())
      const x = [await next(p)], plain = (await at(p)).ink
      await p.locator(B).hover(); await settle(p, 60); ok(`${s}: under the mouse it still says Follow`, (await at(p)).word === 'Follow')
      await p.locator(B).click(); for (const t of [30, 60, 100, 400]) { await settle(p, t); x.push(await next(p)) }
      ok(`${s}: pressed, Following, with the mouse still on it`, (await at(p)).word === 'Following' && (await at(p)).on === 'true', JSON.stringify(await at(p)))
      ok(`${s}: its name stays, and it is said to be pressed`, (await name(p)) === '- button "Follow" [pressed]', await name(p))
      await p.mouse.move(700, 600); await settle(p, 60); await p.locator(B).hover(); for (const t of [30, 100, 400]) { await settle(p, t); x.push(await next(p)) }
      const red = await at(p); ok(`${s}: come back to, Unfollow in red`, red.word === 'Unfollow' && red.ink !== plain && red.on === 'true', JSON.stringify(red))
      await p.locator(B).click(); for (const t of [30, 100, 400]) { await settle(p, t); x.push(await next(p)) }
      ok(`${s}: and back to Follow`, (await at(p)).word === 'Follow' && (await at(p)).ink === plain, JSON.stringify(await at(p)))
      ok(`${s}: nothing beside it moved`, new Set(x).size === 1, x)
      ok(`${s}: told once each`, (await says(p)).join() === 'true,false', await says(p))
      for (let i = 0; i < 7; i++) await p.locator(B).click({ delay: 0 }); await settle(p, 500)
      ok(`${s}: seven quick presses`, (await at(p)).word === 'Following')
      await p.mouse.move(700, 600); await settle(p, 60); await p.locator(B).hover(); await p.mouse.down(); await p.mouse.move(700, 600, { steps: 3 }); await p.mouse.up(); await settle(p, 200)
      ok(`${s}: let go outside is no press`, (await at(p)).word === 'Following', JSON.stringify(await at(p)))
      await p.done()
    }
  }
  const keys = async () => {
    const p = await open('follow-button/Basic', { nogl: true })
    await p.mouse.move(700, 600); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await settle(p, 60)
    const a = await at(p); ok('Space: Following, not Unfollow at once', a.word === 'Following', a.word)
    ok('it keeps the focus', await p.evaluate(() => document.activeElement?.matches('[data-place] button')))
    await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); await settle(p, 60)
    if ((await p.evaluate(() => document.activeElement?.tagName)) === 'BUTTON') ok('come back to by key: Unfollow', (await at(p)).word === 'Unfollow', (await at(p)).word)
    else ok('come back to by key: Unfollow', false, await p.evaluate(() => document.activeElement?.outerHTML.slice(0, 80)))
    await p.keyboard.press('Enter'); await settle(p, 60); ok('Enter: Follow', (await at(p)).word === 'Follow')
    await p.done()
    const d = await open('follow-button/InDialog', { nogl: true })
    await d.locator('[role=dialog] button').first().click(); await d.keyboard.press('Escape'); await d.locator('[role=dialog]').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {})
    ok('Escape goes to the dialog around it', !(await d.locator('[role=dialog]:visible').count()))
    await d.done()
  }
  const finger = async () => {
    const p = await open('follow-button/Basic', { nogl: true, touch: true, width: 390 })
    await p.locator(B).tap(); await settle(p, 200); ok('a tap: Following', (await at(p)).word === 'Following', (await at(p)).word)
    await p.locator('[data-next]').tap(); await settle(p, 60); ok('after a tap elsewhere: Following', (await at(p)).word === 'Following')
    const b = await p.locator(B).boundingBox(), c = await p.context().newCDPSession(p), to = [{ x: b.x + 20, y: b.y + 15 }]
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: to }); await settle(p, 200); ok('a finger held on it does not see Unfollow', (await at(p)).word === 'Following', (await at(p)).word); await c.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] })
    await p.locator(B).tap(); await settle(p, 200); ok('a tap: Follow', (await at(p)).word === 'Follow' && (await says(p)).join() === 'true,false', await says(p))
    await p.done()
  }
  const sends = async () => {
    const p = await open('follow-button/Sends', { nogl: true }), status = () => p.locator('[data-place] [role=status]').textContent()
    const answer = (i, yes) => p.evaluate(([i, yes]) => window.answers[i](yes), [i, yes]).then(() => settle(p, 60))
    await p.locator(B).click(); await settle(p, 40); ok('shown before the answer', (await at(p)).on === 'true')
    const shake = p.evaluate(async () => { const b = document.querySelector('[data-place] button'), out = []; const t = performance.now(); while (performance.now() - t < 500) { await new Promise(requestAnimationFrame); out.push(new DOMMatrix(getComputedStyle(b).transform).m41) } return out })
    await answer(0, false); const x = await shake
    ok('refused: back, said, and shaken', (await at(p)).word === 'Follow' && (await status()) === 'Not saved' && Math.max(...x) > 0.8 && Math.min(...x) < -0.8 && (await says(p)).length === 1, [await status(), Math.max(...x)])
    await p.locator(B).click(); await answer(1, true); ok('kept, and nothing more is said', (await at(p)).on === 'true' && (await status()) === '')
    await p.done()
    const y = await open('follow-button/Yours', { nogl: true })
    await y.locator('[data-at=refuses]').click(); await settle(y, 60); ok('a parent that refuses: nothing', (await at(y, '[data-at=refuses]')).word === 'Follow')
    await y.evaluate(async () => { for (let i = 0; i < 5; i++) { document.querySelector('[data-at=late]').click(); await new Promise((r) => setTimeout(r, 30)) } }); await settle(y, 400)
    ok('five quick presses and a parent 80 ms behind', (await at(y, '[data-at=late]')).word === 'Following' && (await says(y)).join() === 'true,false,true,false,true', await says(y)); await y.done()
    const c = await open('follow-button/Cancels', { nogl: true })
    await c.locator(B).hover(); await settle(c, 60); await c.locator(B).click(); await settle(c, 60); ok('called off: still followed', (await at(c)).word === 'Following'); await c.done()
  }
  const rest = async () => {
    const f = await open('follow-button/InForm', { nogl: true })
    await f.locator('form button[aria-pressed]').click(); ok('a press sends no form', !(await says(f)).length); await f.locator('input').press('Enter'); ok('and it is none of its fields', (await says(f)).join() === 'q', await says(f)); await f.done()
    const d = await open('follow-button/Off', { nogl: true })
    for (const q of ['[data-at=off]', '[data-at=set]']) { const b = await d.locator(q).boundingBox(); await d.mouse.move(b.x + 9, b.y + 9); await settle(d, 60); await d.mouse.down(); await d.mouse.up() }
    const b = await d.locator('[data-at=off]').boundingBox(); await d.mouse.move(b.x + 9, b.y + 9); await settle(d, 60)
    ok('off: it keeps its state and says so', (await at(d, '[data-at=off]')).word === 'Following' && (await at(d, '[data-at=set]')).word === 'Follow', JSON.stringify([await at(d, '[data-at=off]'), await at(d, '[data-at=set]')])); await d.done()
    const c = await open('follow-button/From', { nogl: true })
    await c.evaluate(() => window.toggle()); await settle(c, 80)
    ok('from outside; your ref, id, style, class and handlers', (await at(c)).on === 'true' && (await c.evaluate(() => window.ref.current.id === 'own' && window.ref.current.dataset.x === '1' && window.ref.current.style.marginTop === '3px' && window.ref.current.offsetWidth === 240)))
    await c.locator(B).click(); ok('onClick and onPointerEnter', (await says(c)).join() === 'enter,click', await says(c)); await c.done()
    const t = await open('follow-button/Turns', { nogl: true }); await t.mouse.move(700, 600)
    await t.evaluate(() => window.turn()); await settle(t, 100); await t.locator(B).hover(); await settle(t, 100); ok('from glass to soft: it still hears the mouse', (await at(t)).word === 'Unfollow', (await at(t)).word); await t.done()
    const g = await open('follow-button/Again', { nogl: true })
    for (const v of ['glass', 'soft']) {
      const m = await g.evaluate(async (v) => { const b = document.querySelector(`[data-at=${v}]`), svg = [...b.querySelectorAll('svg')].at(-1), before = +document.querySelector('[data-draws]').dataset.draws, seen = new Set(); let runs = 0; for (let i = 0; i < 25; i++) { seen.add([b, svg].map((x) => x.getBoundingClientRect().x.toFixed(1) + x.getBoundingClientRect().width.toFixed(1)).join()); runs += b.getAnimations({ subtree: true }).length; await new Promise((r) => setTimeout(r, 20)) } return { looks: seen.size, same: svg.isConnected, runs, draws: +document.querySelector('[data-draws]').dataset.draws - before } }, v)
      ok(`${v}: icons made in the parent's render move nothing`, m.looks === 1 && m.same && !m.runs && m.draws > 3, JSON.stringify(m))
    }
    await g.done()
    const z = await open('follow-button/Looks', { nogl: true })
    const h = await z.evaluate(() => [...document.querySelectorAll('[data-place] button')].slice(0, 21).map((b) => { const r = b.getBoundingClientRect(); return [r.width, r.height] }))
    ok('sizes', [0, 7, 14].map((i) => h[i][1]).join() === '32,40,48' && [2, 9, 16].every((i) => h[i][0] === h[i][1]) && [6, 13, 20].map((i) => h[i].join('x')).join() === '28x28,32x32,40x40', JSON.stringify(h))
    await z.done()
  }
  const motion = async () => {
    // The blue is a circle that closes on the press; half way pressed again, it opens from where it is.
    for (const s of ['Basic', 'Soft']) {
      const p = await open(`follow-button/${s}`, { nogl: true })
      const run = (ms) => p.evaluate(async (ms) => { const b = document.querySelector('[data-place] button'), f = b.querySelector(':scope > span[aria-hidden]'), r = b.getBoundingClientRect(), out = []; b.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1, clientX: r.x + 10, clientY: r.y + 8 })); const t = performance.now(); while (performance.now() - t < ms) { await new Promise(requestAnimationFrame); const c = getComputedStyle(f); out.push(c.display === 'none' ? -1 : parseFloat(c.clipPath.replace('circle(', ''))) } return out }, ms)
      const out = await run(60), back = await run(600), gone = await run(500)
      ok(`${s}: half way it goes on from where it is`, out.at(-1) > 5 && Math.abs(back[0] - out.at(-1)) < out[0] / 3, JSON.stringify([out[0], out.at(-1), back[0]]))
      ok(`${s}: then it is gone`, gone.at(-1) === -1, gone.at(-1)); await p.done()
    }
    const r = await open('follow-button/Basic', { nogl: true, reduced: true })
    const still = await r.evaluate(async () => { const b = document.querySelector('[data-place] button'), f = b.querySelector(':scope > span[aria-hidden]'), out = []; b.click(); const t = performance.now(); while (performance.now() - t < 120) { await new Promise(requestAnimationFrame); const c = getComputedStyle(f); out.push([c.clipPath, +c.opacity]) } return out })
    ok('reduced motion: the blue fades where it is', still.every(([c]) => c === 'none') && still.some(([, o]) => o > 0.05 && o < 0.95), JSON.stringify(still.slice(0, 4))); await r.done()
  }
  const jobs = [mouse, keys, finger, sends, rest]
  await Promise.all([0, 1].map(async () => { for (let j; (j = jobs.shift()); ) await j() }))
  await motion()
}
