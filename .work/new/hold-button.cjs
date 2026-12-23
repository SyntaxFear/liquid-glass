module.exports = async ({ open, ok, settle }) => {
  const B = '[data-place] button'
  // How far the fill has come (0 to 1; -1: not there), what is read, and the state.
  const at = (p, q = B) => p.evaluate((q) => { const b = document.querySelector(q), f = b.querySelector('[data-hold=fill]'), c = getComputedStyle(f), lit = b.querySelector(b.dataset.full === '' ? '[data-hold=lit]' : '[data-hold=ink]'); const run = f.getAnimations().find((a) => a.effect.getTiming().duration > 100 && a.playState === 'running'); return { state: b.dataset.state, there: c.display !== 'none' && !/circle\(0/.test(c.clipPath), clip: c.clipPath, run: run ? +run.effect.getComputedTiming().progress.toFixed(2) : null, word: lit.querySelector('.sr-only')?.textContent ?? lit.textContent } }, q)
  const says = (p) => p.evaluate(() => window.said ?? [])
  const yes = async (p) => (await says(p)).filter((x) => x === 'yes').length
  const status = (p) => p.locator('[data-place] [role=status]').first().textContent()
  const next = (p) => p.evaluate(() => document.querySelector('[data-next]').getBoundingClientRect().x)
  const till = (p, state, q = B) => p.waitForFunction(([q, s]) => document.querySelector(q)?.dataset.state === s, [q, state], { timeout: 4000 }).then(() => true, () => false)

  const mouse = async () => {
    for (const s of ['Basic', 'Soft']) {
      const p = await open(`hold-button/${s}`, { nogl: true }), b = p.locator(B), x = [await next(p)]
      ok(`${s}: named by its words`, (await b.ariaSnapshot()).trim() === '- button "Hold to delete"', await b.ariaSnapshot())
      await b.click(); await settle(p, 60); ok(`${s}: a click does nothing and asks for nothing`, !(await yes(p)) && (await status(p)) === '' && (await at(p)).word === 'Hold to delete', JSON.stringify(await at(p)))
      await settle(p, 400); await b.hover(); await p.mouse.down(); await settle(p, 200); const half = await at(p); await p.mouse.up(); await settle(p, 500)
      ok(`${s}: let go too soon: it had run, and is gone`, half.there && !(await yes(p)) && !(await at(p)).there && (await at(p)).state === 'idle', JSON.stringify([half, await at(p)]))
      await p.mouse.down(); await settle(p, 150); await p.mouse.move(700, 500, { steps: 5 }); await settle(p, 700); await p.mouse.up()
      ok(`${s}: moved off, it lets go`, !(await yes(p)) && (await at(p)).state === 'idle')
      await b.hover(); const box = await b.boundingBox(); await p.mouse.move(box.x + 30, box.y + 14); await p.mouse.down(); await p.mouse.move(box.x + 44, box.y + 18, { steps: 3 }); x.push(await next(p))
      ok(`${s}: held to the end, with a hand that shakes`, (await till(p, 'success')) && (await yes(p)) === 1, JSON.stringify(await at(p)))
      await p.mouse.up(); await settle(p, 100); x.push(await next(p)); ok(`${s}: done stays done`, (await at(p)).state === 'success' && (await b.getAttribute('aria-disabled')) === 'true')
      await b.hover(); await p.mouse.down(); await settle(p, 700); await p.mouse.up(); ok(`${s}: and is not done twice`, (await yes(p)) === 1)
      ok(`${s}: nothing beside it moved`, new Set(x).size === 1, x); await p.done()
    }
    const r = await open('hold-button/Basic', { nogl: true }); await r.locator(B).hover(); await r.mouse.down({ button: 'right' }); await settle(r, 700); await r.mouse.up({ button: 'right' }); ok('the right button holds nothing', !(await yes(r))); await r.done()
  }
  const keys = async () => {
    for (const key of ['Space', 'Enter']) {
      const p = await open('hold-button/Basic', { nogl: true }); await p.keyboard.press('Tab')
      await p.keyboard.press(key); await settle(p, 60); ok(`${key}, a short press: nothing, and no question`, !(await yes(p)) && (await status(p)) === '', await status(p))
      await p.keyboard.down(key); for (let i = 0; i < 3; i++) { await settle(p, 50); await p.keyboard.down(key) } await p.keyboard.up(key); await settle(p, 500); ok(`${key}, let go too soon`, !(await yes(p)) && !(await at(p)).there)
      await p.keyboard.down(key); await settle(p, 100); await p.keyboard.press('Escape'); await settle(p, 600); await p.keyboard.up(key); ok(`${key}, Escape lets go`, !(await yes(p)))
      await p.keyboard.down(key); await settle(p, 100); await p.evaluate(() => document.activeElement.blur()); await settle(p, 600); await p.keyboard.up(key); ok(`${key}, the focus gone, it lets go`, !(await yes(p)))
      await p.locator(B).focus(); await p.keyboard.down(key); ok(`${key}, held: done, once`, (await till(p, 'success')) && (await yes(p)) === 1); await p.keyboard.up(key); await settle(p, 100)
      ok(`${key}: the focus stays`, await p.evaluate(() => document.activeElement?.matches('[data-place] button'))); await p.done()
    }
    const d = await open('hold-button/InDialog', { nogl: true }), b = d.locator('[role=dialog] button').first()
    await b.focus(); await d.keyboard.down('Space'); await settle(d, 150); await d.keyboard.press('Escape'); await settle(d, 700); await d.keyboard.up('Space')
    ok('in a dialog: Escape lets go and leaves it open', (await d.locator('[role=dialog]:visible').count()) === 1 && !(await yes(d)))
    await d.keyboard.press('Escape'); await d.locator('[role=dialog]').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {}); ok('the next Escape is the dialog’s', !(await d.locator('[role=dialog]:visible').count())); await d.done()
  }
  const finger = async () => {
    const p = await open('hold-button/Basic', { nogl: true, touch: true, width: 390 }), b = await p.locator(B).boundingBox(), c = await p.context().newCDPSession(p)
    const touch = (type, x = 0, y = 0) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: b.x + 40 + x, y: b.y + 18 + y }] })
    await p.locator(B).tap(); await settle(p, 450); ok('a tap: nothing, and no question', !(await yes(p)) && (await status(p)) === '', await status(p))
    await touch('touchStart'); await settle(p, 200); await touch('touchEnd'); await settle(p, 500); ok('a finger let go too soon', !(await yes(p)) && !(await at(p)).there)
    await touch('touchStart'); await touch('touchMove', 0, 60); await settle(p, 700); await touch('touchEnd'); ok('a finger that scrolls', !(await yes(p)))
    await touch('touchStart'); ok('a finger held', (await till(p, 'success')) && (await yes(p)) === 1); await touch('touchEnd'); await p.done()
  }
  const unfelt = async () => {
    const p = await open('hold-button/Basic', { nogl: true }), click = () => p.evaluate(() => document.querySelector('[data-place] button').click())
    await click(); await settle(p, 60); ok('a click with no press: it asks', !(await yes(p)) && (await status(p)) === 'Press again' && (await at(p)).word === 'Press again', await status(p))
    await click(); ok('and the second one does it', (await till(p, 'success')) && (await yes(p)) === 1); await p.done()
    const q = await open('hold-button/Basic', { nogl: true })
    const talk = () => q.evaluate(() => { const b = document.querySelector('[data-place] button'); for (const type of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(type, { bubbles: true, isPrimary: true, pointerId: 9, pointerType: 'touch', width: 0, height: 0, button: 0 })); b.dispatchEvent(new PointerEvent('click', { bubbles: true, detail: 1 })) })
    await talk(); await settle(q, 60); ok('a phone’s screen reader, which sends a pointer of no size: it asks', (await status(q)) === 'Press again'); await q.locator(B).click(); await settle(q, 80); ok('a real press takes the question away', (await status(q)) === '' && !(await yes(q))); await q.done()
  }
  const sends = async () => {
    const p = await open('hold-button/Sends', { nogl: true }), answer = (i, good) => p.evaluate(([i, g]) => window.answers[i](g), [i, good]).then(() => settle(p, 60)), x = [await next(p)]
    const hold = async () => { await p.locator(B).hover(); await p.mouse.down(); await till(p, 'pending'); await p.mouse.up() }
    await hold(); await settle(p, 300); x.push(await next(p)); ok('it waits, and says so', (await status(p)) === 'Deleting' && (await at(p)).word === 'Deleting' && (await at(p)).there, JSON.stringify(await at(p)))
    const shake = p.evaluate(async () => { const b = document.querySelector('[data-place] button'), out = []; const t = performance.now(); while (performance.now() - t < 500) { await new Promise(requestAnimationFrame); out.push(new DOMMatrix(getComputedStyle(b).transform).m41) } return out })
    await answer(0, false); const s = await shake; ok('refused: back, shaken, and said', (await at(p)).state === 'idle' && (await status(p)) === 'Not deleted' && Math.max(...s) > 0.8 && (await says(p)).join() === 'yes,Error: no', [await status(p), await says(p)])
    await settle(p, 300); x.push(await next(p)); ok('the fill has gone', !(await at(p)).there)
    await hold(); ok('held again: the word of before is gone', (await status(p)) === 'Deleting'); await answer(1, true); x.push(await next(p)); ok('done', (await at(p)).state === 'success' && (await status(p)) === 'Deleted')
    await settle(p, 1100); ok('after `resetAfter` it is as it was', (await at(p)).state === 'idle' && !(await at(p)).there && (await status(p)) === ''); x.push(await next(p)); ok('nothing beside it moved in all that', new Set(x).size === 1, x)
    await hold(); await p.evaluate(() => window.leave()); await answer(2, false); ok('gone before the answer: your handler hears of it still', (await says(p)).filter((e) => /Error/.test(e)).length === 2); await p.done()
    const t = await open('hold-button/Throws', { nogl: true }); await t.locator(B).hover(); await t.mouse.down(); await settle(t, 500); await t.mouse.up(); ok('an action that throws at once', (await says(t)).join() === 'Error: at once' && (await status(t)) === 'Oh', [await says(t), await status(t)]); await t.done()
  }
  const rest = async () => {
    const f = await open('hold-button/InForm', { nogl: true }); await f.locator('form button').first().click({ delay: 400 }); await settle(f, 100); ok('it sends no form', !(await says(f)).length); await f.locator('input').press('Enter'); ok('and it is none of its fields', (await says(f)).join() === 'q', await says(f)); await f.done()
    const d = await open('hold-button/Off', { nogl: true })
    for (const q of ['[data-at=off]', '[data-at=set]']) { const b = await d.locator(q).boundingBox(); await d.mouse.move(b.x + 20, b.y + 9); await d.mouse.down(); await settle(d, 350); await d.mouse.up() }
    ok('off: it cannot be held', !(await yes(d)))
    // (As in Safari, where a press gives a button no focus: there is none to be lost.)
    await d.evaluate(() => document.querySelector('[data-at=turns]').addEventListener('mousedown', (e) => e.preventDefault()))
    await d.locator('[data-at=turns]').hover(); await d.mouse.down(); await settle(d, 200); await d.evaluate(() => window.off(true)); await settle(d, 100); await d.evaluate(() => window.off(false)); await settle(d, 900); await d.mouse.up()
    ok('switched off and on while it is held: not done', !(await yes(d)) && (await at(d, '[data-at=turns]')).state === 'idle' && !(await at(d, '[data-at=turns]')).there, JSON.stringify(await at(d, '[data-at=turns]')))
    await settle(d, 450); await d.locator('[data-at=turns]').hover(); await d.mouse.down(); ok('and it can be held again', await till(d, 'success', '[data-at=turns]')); await d.mouse.up(); await d.done()
    const c = await open('hold-button/Own', { nogl: true }); await c.locator(B).click({ delay: 500 })
    ok('your ref, id, style, class and handler', (await says(c)).join() === 'down,yes' && (await c.evaluate(() => window.ref.current.id === 'own' && window.ref.current.dataset.x === '1' && window.ref.current.style.marginTop === '3px' && window.ref.current.offsetWidth === 240)), await says(c)); await c.done()
    const g = await open('hold-button/Again', { nogl: true })
    for (const v of ['glass', 'soft']) {
      const m = await g.evaluate(async (v) => { const b = document.querySelector(`[data-at=${v}]`), svg = b.querySelector('[data-hold=ink] svg'), seen = new Set(); let runs = 0; for (let i = 0; i < 25; i++) { seen.add([b, svg].map((x) => x.getBoundingClientRect().x.toFixed(1) + x.getBoundingClientRect().width.toFixed(1)).join()); runs += b.getAnimations({ subtree: true }).length; await new Promise((r) => setTimeout(r, 20)) } return { looks: seen.size, same: svg.isConnected, runs } }, v)
      ok(`${v}: an icon made in the parent's render moves nothing`, m.looks === 1 && m.same && !m.runs, JSON.stringify(m))
      await g.locator(`[data-at=${v}]`).hover(); await g.mouse.down(); ok(`${v}: held under a parent that draws itself again`, await till(g, 'success', `[data-at=${v}]`)); await g.mouse.up()
    }
    ok('each once', (await yes(g)) === 2, await yes(g)); await g.done()
    const z = await open('hold-button/Looks', { nogl: true }), h = await z.evaluate(() => [...document.querySelectorAll('[data-place] button')].slice(0, 6).map((b) => b.offsetHeight)); ok('sizes', h.join() === '32,28,40,32,48,40', h); await z.done()
  }
  const motion = async () => {
    // The front goes evenly, the words change where it is, and right to left it comes from the right.
    for (const dir of ['ltr', 'rtl']) {
      const p = await open('hold-button/Basic', { nogl: true, dir }); await p.locator(B).hover()
      await p.mouse.down(); const out = await p.evaluate(async () => { const b = document.querySelector('[data-place] button'), get = (n) => { const e = b.querySelector(`[data-hold=${n}]`), w = e.offsetWidth; const v = getComputedStyle(e).clipPath.match(/inset\((.*)\)/)?.[1].match(/calc\([^)]*\)|\S+/g) ?? []; const px = (s) => { const pc = +(s.match(/(-?[\d.]+)%/)?.[1] ?? 0), m = s.match(/([+-])?\s*([\d.]+)px/); return (pc * w) / 100 + (m ? (m[1] === '-' ? -1 : 1) * +m[2] : 0) }; return [px(v[3] ?? v[1] ?? '0'), w - px(v[1] ?? '0')] }; const rows = []
        // (Held still and set by hand: read as they move, the parts can be of two different frames.)
        const moves = b.getAnimations({ subtree: true }).filter((a) => a.effect.target.dataset.hold); for (const a of moves) a.pause()
        for (let i = 1; i <= 24; i++) { for (const a of moves) a.currentTime = i * 25; await new Promise(requestAnimationFrame); rows.push([get('fill'), get('lit'), get('ink')]) } for (const a of moves) a.play(); return rows })
      await p.mouse.up(); const front = (r) => (dir === 'ltr' ? [r[0][1], r[1][1], r[2][0]] : [r[0][0], r[1][0], r[2][1]]), f = out.map(front), one = f.map((r) => r[1])
      ok(`${dir}: the colour and the words meet at one line`, f.every((r) => Math.abs(r[1] - r[2]) < 1.5 && Math.abs(r[0] - r[1]) < 3.5), JSON.stringify(f.filter((_, i) => i % 6 === 0)))
      ok(`${dir}: it runs one way`, one.every((v, i) => !i || (dir === 'ltr' ? v >= one[i - 1] : v <= one[i - 1])) && Math.abs(one.at(-1) - one[0]) > 40, [one[0], one.at(-1)]); await p.done()
    }
    const r = await open('hold-button/Basic', { nogl: true, reduced: true }); await r.locator(B).hover(); await r.mouse.down(); await settle(r, 220); const half = await r.evaluate(() => { const c = getComputedStyle(document.querySelector('[data-hold=fill]')); return [c.clipPath, +c.opacity] }); ok('reduced motion: the colour comes up all over', half[0] === 'none' && half[1] > 0.1 && half[1] < 0.95, half); ok('and it is held just as long', (await till(r, 'success')) && (await yes(r)) === 1); await r.mouse.up(); await r.done()
  }
  const jobs = [mouse, keys, finger, sends, rest, unfelt]
  await Promise.all([0, 1].map(async () => { for (let j; (j = jobs.shift()); ) await j() }))
  await motion()
}
