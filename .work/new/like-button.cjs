module.exports = async ({ open, ok, settle }) => {
  const B = '[data-place] button'
  const at = (p, q = B) => p.evaluate((q) => { const b = document.querySelector(q); const r = b.getBoundingClientRect(); return { on: b.getAttribute('aria-pressed'), text: b.querySelector('.t-reel') ? b.innerText.replace(/\s/g, '') : '', name: [...b.querySelectorAll('.sr-only')].filter((e) => !e.closest('[aria-hidden]')).map((e) => e.textContent).join('|'), w: Math.round(r.width * 10) / 10, h: r.height } }, q)
  const says = (p) => p.evaluate(() => window.said ?? [])
  const name = async (p, q = B) => (await p.locator(q).first().ariaSnapshot()).trim()

  const mouse = async () => {
    const p = await open('like-button/Basic', { nogl: true })
    ok('named by its label and its count, not pressed', (await name(p)) === '- button "Like 9 likes"', await name(p))
    const a = await at(p); await p.mouse.move(5, 700)
    await p.locator(B).click(); await settle(p, 60)
    const b = await at(p)
    ok('a press: pressed, one more', b.on === 'true' && b.name.includes('10 likes'), JSON.stringify(b))
    await settle(p, 1600); const c = await at(p)
    ok('9 to 10 moves nothing beside it', a.w === c.w, `${a.w} ${c.w}`)
    await p.locator(B).click(); await settle(p, 60)
    ok('pressed again: back', (await at(p)).name.includes('9 likes') && (await at(p)).on === 'false')
    ok('told once each', (await says(p)).join() === 'true,false', await says(p))
    for (let i = 0; i < 7; i++) await p.locator(B).click({ delay: 0 })
    await settle(p, 1500)
    ok('seven quick presses: pressed, ten', (await at(p)).on === 'true' && (await at(p)).name.includes('10'), JSON.stringify(await at(p)))
    const box = await p.locator(B).boundingBox()
    await p.mouse.move(box.x + 10, box.y + 10); await p.mouse.down(); await p.mouse.move(box.x + 300, box.y + 200, { steps: 4 }); await p.mouse.up(); await settle(p, 100)
    ok('let go outside is no press', (await at(p)).on === 'true')
    await p.done()
  }
  const keys = async () => {
    const p = await open('like-button/Basic', { nogl: true })
    await p.keyboard.press('Tab'); await p.keyboard.press('Space'); const a = (await at(p)).on; await p.keyboard.press('Enter'); const b = (await at(p)).on
    ok('Space and Enter', a === 'true' && b === 'false', [a, b])
    ok('it keeps the focus', await p.evaluate(() => document.activeElement?.matches('[data-place] button')))
    await p.done()
    const d = await open('like-button/InDialog', { nogl: true })
    await d.locator('[role=dialog] button').first().click(); await d.keyboard.press('Escape'); await d.locator('[role=dialog]').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {})
    ok('Escape goes to the dialog around it', !(await d.locator('[role=dialog]:visible').count()), await d.locator('[role=dialog]').evaluateAll((all) => all.map((e) => e.outerHTML.slice(0, 200))))
    await d.done()
  }
  const finger = async () => {
    const p = await open('like-button/Basic', { nogl: true, touch: true, width: 390 })
    await p.locator(B).tap(); await settle(p, 100)
    ok('a tap', (await at(p)).on === 'true' && (await says(p)).length === 1)
    await p.done()
  }
  const motion = async () => {
    const p = await open('like-button/Basic', { nogl: true })
    const sample = (press, ms) => p.evaluate(async ([press, ms]) => { const b = document.querySelector('[data-place] button'), m = b.querySelector('span[aria-hidden] '), out = []; if (press) b.click(); const t = performance.now(); while (performance.now() - t < ms) { await new Promise(requestAnimationFrame); const f = m.children[1]; out.push([+getComputedStyle(m).scale || 1, +getComputedStyle(f).scale || 0]) } return out }, [press, ms])
    const up = await sample(true, 900)
    ok('the heart swells to a quarter more and rests', Math.max(...up.map((x) => x[0])) > 1.15 && Math.abs(up.at(-1)[0] - 1) < 0.02, Math.max(...up.map((x) => x[0])))
    ok('the colour grows out of its middle', up[0][1] < 0.6 && up.at(-1)[1] === 1, up[0])
    await sample(true, 300); const half = await sample(true, 140), back = await sample(true, 300)
    ok('let go half way it goes on from where it is', Math.abs(back[0][0] - half.at(-1)[0]) < 0.09 && back.every((x, i) => !i || x[0] <= back[i - 1][0] + 0.001), JSON.stringify([half.at(-1), back[0], back.at(-1)]))
    await p.done()
    const r = await open('like-button/Basic', { nogl: true, reduced: true })
    const still = await r.evaluate(async () => { const b = document.querySelector('[data-place] button'), m = b.querySelector('span[aria-hidden]'), out = []; b.click(); const t = performance.now(); while (performance.now() - t < 400) { await new Promise(requestAnimationFrame); out.push(getComputedStyle(m).scale + getComputedStyle(m.children[1]).scale + ' ' + getComputedStyle(m.children[1]).opacity) } return out })
    ok('reduced motion: it fades, nothing changes its size', still.every((x) => /^none1 /.test(x)) && still.at(-1).endsWith(' 1'), [still[0], still.at(-1)])
    await r.done()
  }
  const parent = async () => {
    for (const dir of ['ltr', 'rtl']) {
      const p = await open('like-button/Yours', { nogl: true, dir })
      const k = '[data-at=keeps]', c = '[data-at=counts]', no = '[data-at=refuses]'
      await p.locator(k).click(); await settle(p, 80)
      if (dir === 'rtl') { ok('a late parent: nothing before its answer', (await at(p, k)).on === 'false' && (await at(p, k)).name.includes('12 '), JSON.stringify(await at(p, k))); await settle(p, 700) }
      ok(`a parent that keeps only the press (${dir}): 13`, (await at(p, k)).on === 'true' && (await at(p, k)).name.includes('13 '), JSON.stringify(await at(p, k)))
      await p.evaluate(() => window.count(20)); await settle(p, 60)
      ok('a count of its own is taken as it is', (await at(p, k)).name.includes('20 '), (await at(p, k)).name)
      await p.locator(c).click(); await settle(p, 60); const one = (await at(p, c)).name; await p.locator(c).click(); await settle(p, 60)
      ok('a parent that counts too: no one is counted twice', one.includes('8 ') && (await at(p, c)).name.includes('7 '), [one, (await at(p, c)).name])
      await p.locator(no).click(); await settle(p, 60)
      ok('a parent that refuses: nothing', (await at(p, no)).on === 'false' && (await at(p, no)).name.includes('12 '))
      await p.done()
    }
    const p = await open('like-button/Own', { nogl: true })
    await p.locator(B).click(); await p.evaluate(() => window.count(40)); await settle(p, 60); const a = (await at(p)).name
    await p.locator(B).click(); await settle(p, 60)
    ok('fetched anew while pressed: 40, and 39 without', a.includes('40 ') && (await at(p)).name.includes('39 '), [a, (await at(p)).name])
    await p.done()
    const t = await open('like-button/Slow', { nogl: true })
    for (const [n, ends] of [[5, 'true'], [4, 'true'], [1, 'false']]) { await t.evaluate(async (n) => { const b = document.querySelector('[data-place] button'); for (let i = 0; i < n; i++) { b.click(); await new Promise((r) => setTimeout(r, 30)) } }, n); await settle(t, 400); ok(`${n} quick presses and a parent 80 ms behind`, (await at(t)).on === ends, [await at(t), await says(t)].map((x) => JSON.stringify(x)).join()) }
    await t.done()
    const g = await open('like-button/Again', { nogl: true })
    for (const v of ['glass', 'soft']) {
      const moved = await g.evaluate(async (v) => {
        const b = document.querySelector(`[data-at=${v}]`), svg = b.querySelector('svg'), before = +document.querySelector('[data-draws]').dataset.draws
        const shape = () => [b, ...b.querySelectorAll('svg')].map((x) => { const r = x.getBoundingClientRect(); return [r.x, r.width].map((n) => n.toFixed(1)) }).join()
        const seen = new Set(); for (let i = 0; i < 25; i++) { seen.add(shape()); await new Promise((r) => setTimeout(r, 20)) }
        return { looks: seen.size, same: svg.isConnected, anims: b.getAnimations({ subtree: true }).length, draws: +document.querySelector('[data-draws]').dataset.draws - before }
      }, v)
      ok(`${v}: an icon made in the parent's render moves nothing`, moved.looks === 1 && moved.same && !moved.anims && moved.draws > 3, JSON.stringify(moved))
    }
    await g.done()
    const q = await open('like-button/Cancels', { nogl: true })
    await q.locator(B).click(); await settle(q, 60); ok('called off: nothing', (await at(q)).on === 'false' && (await at(q)).name.includes('5 ')); await q.done()
  }
  const sends = async () => {
    const p = await open('like-button/Sends', { nogl: true })
    const answer = (i, yes) => p.evaluate(([i, yes]) => window.answers[i](yes), [i, yes]).then(() => settle(p, 40))
    const press = () => p.locator(B).click(), status = () => p.locator('[data-place] [role=status]').textContent()
    await press(); ok('shown before the answer', (await at(p)).on === 'true')
    await answer(0, false); ok('refused: back, and said', (await at(p)).on === 'false' && (await at(p)).name.includes('9 ') && (await status()) === 'Not saved' && (await says(p)).length === 1, await status())
    await settle(p, 300)
    await press(); ok('the next press takes the word away', (await status()) === ''); await answer(1, true); ok('kept', (await at(p)).on === 'true')
    await press(); await answer(2, false); ok('a like that cannot be taken back stays', (await at(p)).on === 'true' && (await at(p)).name.includes('10 '))
    // On, off, on (3, 4, 5): answers in any order.
    await press(); await press(); await answer(4, true); await answer(3, false); ok('an older one refused late changes nothing', (await at(p)).on === 'true' && (await status()) === '')
    await press(); await press(); await press(); await answer(7, false); await answer(6, true); await answer(5, true)
    ok('the last refused, the one before it kept: that one', (await at(p)).on === 'true', JSON.stringify(await at(p)))
    await press(); await p.evaluate(() => window.leave()); await answer(8, false); ok('gone before the answer: your handler hears of it still', (await says(p)).length === 5, await says(p))
    await p.done()
    const s = await open('like-button/Sends', { nogl: true })
    await s.locator(B).click(); await s.evaluate(() => window.answers[0](false))
    const x = await s.evaluate(async () => { const b = document.querySelector('[data-place] button'), out = []; const t = performance.now(); while (performance.now() - t < 260) { await new Promise(requestAnimationFrame); out.push(new DOMMatrix(getComputedStyle(b).transform).m41) } return out })
    ok('refused, it shakes as a field does', Math.max(...x) > 0.8 && Math.min(...x) < -0.8 && x.at(-1) === 0, [Math.min(...x), Math.max(...x)])
    await s.done()
  }
  const rest = async () => {
    const o = await open('like-button/Odd', { nogl: true })
    const n = {}; for (const k of ['NaN', '-4', '2.9', 'Infinity', '1', '999', '999999', 'mine0']) n[k] = (await at(o, `[data-n="${k}"]`)).name
    ok('odd counts', n.NaN === 'Like' && n['-4'] === 'Like|0 likes' && n['2.9'] === 'Like|2 likes' && n.Infinity === 'Like' && n['1'] === 'Like|1 like' && n['999999'] === 'Like|999,999 likes' && n.mine0 === 'Like|1 like', JSON.stringify(n))
    const w = (await at(o, '[data-n="999"]')).w; await o.locator('[data-n="999"]').click(); await settle(o, 1500)
    ok('999 to 1K moves nothing beside it', w === (await at(o, '[data-n="999"]')).w)
    await o.done()
    const f = await open('like-button/InForm', { nogl: true })
    await f.locator('form button[aria-pressed]').click(); ok('a press sends no form', !(await says(f)).length); await f.locator('input').press('Enter'); ok('and it is none of its fields', (await says(f)).join() === 'q', await says(f)); await f.done()
    const d = await open('like-button/Off', { nogl: true })
    for (const q of ['[data-at=off]', '[data-at=set]']) await d.locator(q).click({ force: true }).catch(() => {})
    ok('off: it keeps its state', (await at(d, '[data-at=off]')).on === 'true' && (await at(d, '[data-at=set]')).on === 'false'); await d.done()
    const c = await open('like-button/From', { nogl: true })
    await c.evaluate(() => window.toggle()); await settle(c, 80)
    ok('from outside; your ref, id, style, class and handler', (await at(c)).on === 'true' && (await c.evaluate(() => window.ref.current.id === 'own' && window.ref.current.dataset.x === '1' && window.ref.current.style.marginTop === '3px' && window.ref.current.offsetWidth === 240)))
    await c.locator(B).click(); ok('onClick', (await says(c)).join() === 'click'); await c.done()
    const l = await open('like-button/Long', { nogl: true, lang: 'de', width: 320 }); ok('in the page’s language', (await at(l)).name.includes('9.007.199.254'), (await at(l)).name); await l.done()
    const z = await open('like-button/Looks', { nogl: true })
    const h = await z.evaluate(() => [...document.querySelectorAll('[data-place] button')].map((b) => { const r = b.getBoundingClientRect(); return [r.height, b.querySelector('.t-reel') ? 0 : r.width] }))
    ok('sizes', h.filter((_, i) => i % 6 === 0).map((x) => x[0]).join() === '32,40,48' && h.filter((_, i) => i % 6 === 5).map((x) => x.join('x')).join() === '28x28,32x32,40x40', JSON.stringify(h))
    await z.done()
  }
  // (Independent pages: side by side, three at a time.)
  const jobs = [mouse, keys, finger, parent, sends, rest]
  await Promise.all([0, 1].map(async () => { for (let j; (j = jobs.shift()); ) await j() }))
  await motion()
}
