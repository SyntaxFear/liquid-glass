// Org Chart: where people stand, folding in and out, choosing by mouse, finger and key, and data that is not nice.
module.exports = async ({ open, ok, settle }) => {
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  const near = (a, b, by = 1.5) => Math.abs(a - b) <= by
  // Everybody in sight as they are seen, and the lines' ends, in the page's px.
  const drawn = (p, n = 0) => p.evaluate((n) => {
    const tree = document.querySelectorAll('[role=tree]')[n], box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 } }
    const all = Object.fromEntries([...tree.querySelectorAll('[data-card]')].map((e) => [e.dataset.card, box(e)]))
    const lines = [...tree.querySelectorAll('path[data-line]')].map((e) => { const o = e.ownerSVGElement.getBoundingClientRect(), long = e.getTotalLength(), at = (l) => { const { x, y } = e.getPointAtLength(l); return [x + o.left, y + o.top] }; return { from: e.ownerSVGElement.dataset.lines, to: e.dataset.line, on: 'on' in e.dataset, list: 'list' in e.ownerSVGElement.dataset, a: at(0), b: at(long) } })
    const lens = [...document.querySelectorAll('[data-glass-reading] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map(box)
    return { all, lines, lens, names: Object.keys(all).join(), page: document.documentElement.scrollWidth }
  }, n)
  // Nobody on anybody, everybody on the page, and every line from one to the other.
  const clear = ({ all, lines, page }, width) => {
    const list = Object.entries(all), out = []
    list.forEach(([n, a], i) => { if (a.l < -0.5 || a.r > width + 0.5) out.push(`${n} past the page`); list.forEach(([m, b], j) => j < i && a.l < b.r - 1 && a.r > b.l + 1 && a.t < b.b - 1 && a.b > b.t + 1 && out.push(`${n} on ${m}`)) })
    for (const { from, to, list, a, b } of lines) if (!near(a[1], all[from].b) || (list ? !near(b[1], all[to].y) || (!near(b[0], all[to].l) && !near(b[0], all[to].r)) : !near(b[0], all[to].x) || !near(b[1], all[to].t))) out.push(`line ${from} to ${to}`)
    if (page > width) out.push(`page ${page}`)
    return out.slice(0, 4).join('; ')
  }

  const p = await open('org-chart/Driven', { nogl: true })
  const use = async (o, ms = 200) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  const card = (name) => p.locator(`[data-card="${name}"]`)
  let d = await drawn(p), a = d.all
  ok('those under one stand side by side, and who leads nobody in a list', near(a.mateo.t, a.lena.t) && near(a.lena.t, a.tom.t) && a.mateo.l < a.lena.l && a.lena.l < a.tom.l && near(a.yuki.l, a.omar.l) && a.yuki.b < a.omar.t && a.ana.b < a.mateo.t, JSON.stringify(a))
  ok('and one over the middle of the others', near(a.ana.x, (a.mateo.x + a.tom.x) / 2), `${a.ana.x}`)
  ok('nobody on anybody, and lines from one to the next', !clear(d, 1000) && d.lines.length === 6, clear(d, 1000))
  await card('ines').click(); await settle(p, 300); d = await drawn(p)
  ok('a press chooses: one lens round them, the line up to the top is lit', (await told(p)) === '["ines"]' && d.lens.length === 1 && near(d.lens[0].x, a.ines.x) && near(d.lens[0].t, a.ines.t - 6) && d.lines.filter(({ on }) => on).map(({ to }) => to).join() === 'lena,ines', JSON.stringify([await told(p), d.lens, d.lines.filter(({ on }) => on)]))
  ok('said as chosen', (await p.locator('[role=treeitem][aria-selected=true]').count()) === 1)
  const disc = (name) => card(name).locator('xpath=./span[last()]')
  await disc('mateo').click(); await settle(p, 400); d = await drawn(p)
  ok('the disc folds in, chooses nobody and says how many', (await told(p)) === '["ines",2]' && !('yuki' in d.all) && (await disc('mateo').innerText()) === '2' && (await p.locator('[role=treeitem][aria-expanded=false]').count()) === 1 && !clear(d, 1000), `${await told(p)} ${d.names}`)
  await disc('lena').click(); await settle(p, 400); d = await drawn(p); ok('whoever is folded in has no glass, and stays chosen', d.lens.length === 0 && d.lines.filter(({ on }) => on).length === 1)
  await disc('lena').click(); await settle(p, 400); d = await drawn(p); ok('and has it again', d.lens.length === 1 && near(d.lens[0].x, d.all.ines.x) && near(d.lens[0].y, d.all.ines.y), JSON.stringify(d.lens))
  // Keys.
  const at = () => p.evaluate(() => document.activeElement?.querySelector('[data-card]')?.dataset.card)
  await use({ defaultValue: null, value: null }); await p.mouse.click(5, 740); await p.keyboard.press('Tab'); const went = [await at()]
  for (const k of ['Home', 'ArrowDown', 'ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowLeft', 'End', 'l', 'ArrowUp', 'ArrowLeft']) { await p.keyboard.press(k); await settle(p, 260); went.push(await at()) }
  ok('the keys of a tree: down and up, in and out, open and shut, first, last, by a letter', went.slice(1).join() === 'ana,mateo,mateo,yuki,omar,mateo,mateo,tom,lena,mateo,ana', went.join())
  ok('one stop for Tab', (await p.locator('[role=tree] [tabindex="0"]').count()) === 1)
  const ring = await p.evaluate(() => getComputedStyle(document.activeElement.querySelector('[data-card]')).outlineStyle); ok('the focus is seen on the plate', ring === 'solid', ring)
  // Data that is not nice.
  const one = (value, children, more) => ({ value, label: value, ...(children && { children }), ...more })
  const cases = {
    'one alone': [one('a')],
    'a chain of eight': [[...'abcdefgh'].reduceRight((below, v) => one(v, below ? [below] : undefined), null)],
    'many under the first': [one('a', Array.from({ length: 9 }, (_, i) => one(`b${i}`)))],
    'three at the top': [one('a', [one('a1'), one('a2')]), one('b'), one('c', [one('c1', [one('c2')])])],
    'nobody in a team': [one('a', [one('b', []), one('c')])],
    'names that are none': [one('toString', [one('constructor'), { value: '"]', label: '' }])],
    'uneven': [one('a', [one('b', [one('c', [one('d'), one('e')]), one('f', [one('g')])]), one('h', [one('i', [one('j')]), one('k')])])],
  }
  for (const [name, items] of Object.entries(cases)) { await use({ items }); d = await drawn(p); ok(`${name}: nobody on anybody, lines right`, !clear(d, 1000) && !/NaN|undefined/.test(await p.evaluate(() => document.querySelector('#mine').innerHTML)), `${clear(d, 1000)} ${d.names}`) }
  await use({ items: cases.uneven, expanded: ['a', 'h'], className: 'w-80' }, 400); const over = await p.evaluate(() => { const all = [...document.querySelectorAll('#mine [data-card]')]; return all.flatMap((e) => { const c = e.querySelector(':scope > span:last-child'), r = c.getBoundingClientRect(); return getComputedStyle(c).position !== 'absolute' ? [] : all.filter((o) => o !== e).filter((o) => { const q = o.getBoundingClientRect(); return r.bottom > q.top && r.top < q.bottom && r.left < q.right && r.right > q.left }).map((o) => `${e.dataset.card} on ${o.dataset.card}`) }) }); ok('the disc of a folded team lies on nobody', !over.length, over.join())
  await use({ items: cases.uneven, expanded: ['a'], defaultValue: undefined, className: 'w-80' }, 300); await card('h').click(); await settle(p, 500); d = await drawn(p); ok('the rim ends over the disc of a folded team', d.lens.length === 1 && near(d.lens[0].t, d.all.h.t - 6) && near(d.lens[0].b, d.all.h.b), JSON.stringify([d.lens, d.all.h]))
  await use({ items: [one('__proto__', [one('x')])] }); ok('nor one that is the name of something else', await p.evaluate(() => !!document.querySelector('path[data-line=x]').getAttribute('d')))
  await use({ items: [] }); ok('nobody', /Nobody here/.test(await p.evaluate(() => document.body.innerText)) && (await p.locator('[role=tree]').count()) === 0)
  await use({ items: [one('a', [one('b', undefined, { disabled: true, icon: '★' }), one('c')])], value: undefined }); await p.evaluate(() => (window.told = [])); await card('b').click({ force: true }); ok('who is disabled is not chosen', (await told(p)) === '[]', await told(p))
  await card('c').click(); await use({ items: [one('a', [one('new'), one('b'), one('c')])] }, 300); d = await drawn(p); ok('another comes: the same one is chosen, where they stand now', d.lens.length === 1 && near(d.lens[0].x, d.all.c.x), JSON.stringify(d.lens))
  await use({ items: [one('a', [one('b')])] }, 400); d = await drawn(p); ok('the chosen one goes: no glass', d.lens.length === 0 && d.lines.every(({ on }) => !on))
  await use({ items: [one('a', Array.from({ length: 1000 }, (_, i) => one(`n${i}`)))] }, 900); d = await drawn(p); ok('a thousand', Object.keys(d.all).length === 1001 && near(d.lines.at(-1).b[1], d.all.n999.y))
  await use({ defaultExpanded: [], disabled: true }); await p.evaluate(() => (window.told = [])); await card('tom').click({ force: true }); ok('off: nothing can be chosen', (await told(p)) === '[]')
  await use({}); ok('id, data, style and class of the user arrive', await p.evaluate(() => { const e = document.querySelector('#mine'); return 'mine' in e.dataset && e.style.marginTop === '7px' && e.offsetWidth === 672 && document.querySelector('[role=tree]').getAttribute('aria-label') === 'The house' }))
  await p.done()

  const k = await open('org-chart/Kept', { nogl: true, height: 900 })
  const pick = (n, name) => k.locator('[role=tree]').nth(n).locator(`[data-card="${name}"]`)
  await pick(0, 'lena').click(); await settle(k, 300); d = await drawn(k); ok('a parent that refuses: nothing changes', d.lines.filter(({ on }) => on).map(({ to }) => to).join() === 'tom' && d.names === 'ana,mateo,lena,tom', d.names)
  await pick(0, 'lena').locator('xpath=./span[last()]').click(); await settle(k, 300); ok('nor does a branch open', (await drawn(k)).names === 'ana,mateo,lena,tom')
  await pick(1, 'lena').click(); await settle(k, 500); d = await drawn(k, 1); ok('one that is late comes', d.lines.filter(({ on }) => on).map(({ to }) => to).join() === 'lena')
  await pick(1, 'lena').locator('xpath=./span[last()]').click(); await settle(k, 700); ok('and a branch opens late', (await drawn(k, 1)).names === 'ana,mateo,lena,ines,tom', (await drawn(k, 1)).names); await k.done()

  await Promise.all([['Basic', 390, 'ltr'], ['Basic', 320, 'rtl'], ['Basic', 700, 'rtl'], ['Basic', 480, 'ltr'], ['Long', 390, 'ltr'], ['Long', 320, 'rtl'], ['Many', 1200, 'ltr'], ['Many', 320, 'ltr']].map(async ([scene, width, dir]) => {
    const q = await open(`org-chart/${scene}`, { nogl: true, width, dir }); await settle(q, 200); const d = await drawn(q); ok(`${scene}, ${width} px, ${dir}: nobody on anybody, nobody past the page`, !clear(d, width), clear(d, width))
    if (scene === 'Basic' && width === 390) ok('on a phone it is an outline', d.all.mateo.b < d.all.lena.t && d.all.yuki.l > d.all.mateo.l && d.all.mateo.l > d.all.ana.l)
    if (scene === 'Basic' && width === 700) ok('from right to left the first stands at the right', d.all.mateo.l > d.all.lena.l && d.all.yuki.r < d.all.mateo.r)
    await q.done()
  }))
  const f = await open('org-chart/Basic', { nogl: true, width: 390, touch: true }); await f.locator('[data-card=tom]').tap(); await settle(f, 300); d = await drawn(f); ok('a tap chooses', d.lens.length === 1 && near(d.lens[0].y, d.all.tom.y)); await f.done()

  // Motion: who stands beside goes along, the lines and the glass with them; the folded go under the one above.
  const film = (page, act, ms) => page.evaluate(async ([act, ms]) => {
    const c = (n) => document.querySelector(`[data-card="${n}"]`)?.getBoundingClientRect(), out = [], seen = () => { const [tom, ana, omar] = ['tom', 'ana', 'omar'].map(c), line = document.querySelector('path[data-line=tom]'), l = document.querySelector('[data-glass-reading] [data-glass-host]')?.getBoundingClientRect(), o = line.ownerSVGElement.getBoundingClientRect(), end = line.getPointAtLength(line.getTotalLength()); return { y: tom.y, omar: omar && [omar.x - ana.x, omar.y], line: Math.abs(end.y + o.y - tom.y - tom.height / 2), lens: l ? Math.abs(l.y + l.height / 2 - tom.y - tom.height / 2) : null } }
    const from = seen(); window.use(act); const t = performance.now(); while (performance.now() - t < ms) { await new Promise((r) => requestAnimationFrame(r)); out.push(seen()) } return [from, ...out]
  }, [act, ms])
  const wide = { value: 'tom', expanded: ['ana', 'mateo', 'lena'] }, m = await open('org-chart/Driven', { width: 390, height: 900 }); await m.evaluate((o) => window.use(o), wide); await settle(m, 1500)
  const shut = { value: 'tom', expanded: ['ana', 'lena'] }, full = await film(m, shut, 1200), y0 = full[0].y, y1 = full.at(-1).y
  ok('a branch folds in: those below come up over many frames', y1 < y0 - 60 && full.filter(({ y }) => y < y0 - 5 && y > y1 + 5).length > 2 && full[1].y > y0 - (y0 - y1) * 0.5, full.slice(0, 6).map(({ y }) => y.toFixed(0)).join())
  ok('the line and the glass go along in every frame', full.every(({ line, lens }) => line < 1.6 && lens < 1.6), JSON.stringify(full.find(({ line, lens }) => line >= 1.6 || lens >= 1.6)))
  ok('who is folded in goes up under the one above them, and is gone', full[0].omar && !full.at(-1).omar && full.filter(({ omar }) => omar).at(-1).omar[1] < full[0].omar[1] - 10, JSON.stringify(full.filter(({ omar }) => omar).at(-1).omar))
  const half = await film(m, { value: 'tom', expanded: ['ana', 'mateo', 'lena'] }, 90), back = await film(m, shut, 1000); ok('turned round half way it goes on from there', Math.abs(back[1].y - half.at(-1).y) < (y0 - y1) * 0.35 && near(back.at(-1).y, y1), `${half.at(-1).y} → ${back[1].y} → ${back.at(-1).y}`)
  await m.done(); const z = await open('org-chart/Driven', { width: 390, height: 900, reduced: true }); await z.evaluate((o) => window.use(o), wide); await settle(z, 800)
  const jump = await film(z, shut, 400); ok('reduced motion: at once, and nobody travels', near(jump[2].y, y1) && jump.every(({ omar }, i) => !omar || near(omar[1], jump[0].omar[1], 1)) && !jump.at(-1).omar, JSON.stringify(jump.slice(0, 4)))
  await z.done()
}
