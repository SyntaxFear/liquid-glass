// Word Cloud: how large the words are and where, every way to read one, and words that are not nice.
module.exports = async ({ open, ok, settle }) => {
  const S = '[role=slider]'
  const text = (p) => p.locator(S).first().getAttribute('aria-valuetext')
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  const drawn = (p) => p.evaluate(() => {
    const all = document.querySelector('[role=slider]').parentElement, o = all.getBoundingClientRect()
    const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, x: (r.left + r.right) / 2 - o.left, y: (r.top + r.bottom) / 2 - o.top } }
    const words = [...all.querySelectorAll('[data-word]')].map((e) => ({ ...box(e), i: +e.dataset.word, text: e.textContent, size: parseFloat(getComputedStyle(e).fontSize), cut: e.scrollWidth > e.clientWidth, color: getComputedStyle(e).color, bad: /NaN|undefined|Infinity/.test(e.outerHTML) }))
    const lens = [...document.querySelectorAll('[data-glass-reading] [data-glass-host]')].filter((e) => !e.hasAttribute('data-ending-style')).map(box)
    return { words, lens, w: o.width, h: o.height, page: document.documentElement.scrollWidth }
  })
  const near = (a, b, by = 1.5) => Math.abs(a - b) <= by
  // No word on another, none past the edge.
  const clear = ({ words, w, h }) => {
    const out = []
    words.forEach((a, i) => { if (a.l < -0.5 || a.r > w + 0.5 || a.t < -0.5 || a.b > h + 0.5) out.push(`${a.text} out`); words.forEach((b, j) => j < i && a.l < b.r - 0.5 && a.r > b.l + 0.5 && a.t < b.b - 0.5 && a.b > b.t + 0.5 && out.push(`${a.text} on ${b.text}`)) })
    return out.slice(0, 5).join('; ')
  }
  const p = await open('word-cloud/Driven', { nogl: true })
  const use = async (o, ms = 150) => { await p.evaluate((o) => window.use(o), o); await settle(p, ms) }
  await settle(p, 400); let d = await drawn(p); const by = (t) => d.words.find((one) => one.text === t)
  ok('four times as much is twice as tall', near(by('quiet').size / by('garden').size, 2, 0.02) && near(by('breakfast').size / by('garden').size, 1.5, 0.02), JSON.stringify(d.words.map(({ text, size }) => [text, size])))
  ok('the largest is in the middle', near(by('quiet').x, d.w / 2, 6) && near(by('quiet').y, d.h / 2, 6), JSON.stringify(by('quiet')))
  ok('none on another, none past the edge, none cut', !clear(d) && d.words.every(({ cut, bad }) => !cut && !bad), clear(d))
  const was = JSON.stringify(d.words.map(({ text, x, y }) => [text, Math.round(x), Math.round(y)]))
  const box = await p.locator(S).locator('..').boundingBox()
  await p.mouse.move(box.x + by('breakfast').x, box.y + by('breakfast').y); await settle(p, 600); d = await drawn(p)
  ok('the mouse reads a word, by its place in the data', (await text(p)) === 'breakfast: 36' && (await told(p)) === '[2]' && d.lens.length === 2, `${await text(p)} ${await told(p)}`)
  ok('the lens lies round it', near(d.lens[0].x, by('breakfast').x) && near(d.lens[0].y, by('breakfast').y) && d.lens[0].l < by('breakfast').l && d.lens[0].r > by('breakfast').r, JSON.stringify(d.lens[0]))
  await p.mouse.move(box.x + 3, box.y + 3); await settle(p, 300); ok('beside the words nothing is read', (await drawn(p)).lens.length === 0 && (await told(p)) === '[2,null]')
  await p.mouse.click(5, 700); await p.keyboard.press('Tab'); await p.keyboard.press('Home'); await settle(p, 60)
  const went = [(await text(p)).split(':')[0]]; for (const k of ['ArrowDown', 'ArrowRight', 'ArrowUp', 'End', 'ArrowDown', 'Home']) { await p.keyboard.press(k); await settle(p, 25); went.push((await text(p)).split(':')[0]) }
  ok('the keys go from the largest to the smallest', went.join() === 'quiet,breakfast,garden,breakfast,slow,slow,quiet', went.join())
  await p.keyboard.press('Escape'); await settle(p, 300); ok('Escape puts the glass away', (await drawn(p)).lens.length === 0)
  await p.keyboard.press('ArrowDown'); await settle(p, 100); ok('and a key brings it back', (await drawn(p)).lens.length === 2)
  // New data.
  await use({ data: [{ label: 'garden', value: 80 }, { label: 'quiet', value: 5 }, { label: 'new', value: 20 }] }, 1200); d = await drawn(p)
  ok('new data: each has its new size and place', near(by('garden').x, d.w / 2, 6) && by('garden').size > by('new').size && by('new').size > by('quiet').size && !clear(d), JSON.stringify(d.words))
  await use({}, 1200); d = await drawn(p); ok('the same words are in the same places again', JSON.stringify(d.words.map(({ text, x, y }) => [text, Math.round(x), Math.round(y)])) === was)
  const many = (n, f) => Array.from({ length: n }, (_, i) => ({ label: f(i)[0], value: f(i)[1] }))
  const autumn = { leaves: 42, rain: 30, soup: 22, wind: 20, boots: 14, pumpkins: 12, umbrellas: 11, chestnuts: 10, light: 7, fog: 7, late: 5, mud: 5 }
  await use({ height: 220, data: Object.entries(autumn).map(([label, value]) => ({ label, value })) }, 1200); d = await drawn(p)
  const close = d.words.flatMap((a) => d.words.filter((b) => b !== a && b.l >= a.r - 1 && Math.abs(a.y - b.y) < Math.min(a.size, b.size) / 2 && b.l - a.r < Math.min(a.size, b.size) * 0.45).map((b) => `${a.text} ${b.text} ${b.l - a.r}`))
  ok('two beside each other do not read as one name', !close.length, close.join('; '))
  await use({ height: undefined, data: [{ label: 'a', value: 4, tone: 'purple' }, { label: 'b', value: 3, tone: 'red' }] }, 400); d = await drawn(p); ok('a colour that is none: the colour of the text', d.words.length === 2 && d.words[0].color !== d.words[1].color, JSON.stringify(d.words)); await use({}, 600)
  const cases = {
    one: [{ label: 'hello', value: 3 }],
    same: many(12, (i) => [`word${i}`, 7]),
    odd: [{ label: '__proto__', value: 3 }, { label: 'constructor', value: 2 }, { label: 'twice', value: 2 }, { label: 'twice', value: 1 }],
    far: [{ label: 'huge', value: 1e300 }, { label: 'tiny', value: 1e-300 }, { label: 'some', value: 1e299 }],
    holes: [{ label: 'some', value: 3 }, { label: 'none', value: 0 }, { label: 'less', value: -4 }, { label: 'null', value: null }, { label: 'text', value: 'x' }, { label: '', value: 9 }, { label: '   ', value: 9 }],
    wide: [{ label: 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen', value: 5 }, { label: 'b', value: 4 }],
    long: [{ label: 'It is so long that it can not have room on one line however small it is written, not in this place and not in one that is twice as wide', value: 5 }, { label: 'b', value: 4 }],
    script: [{ label: 'سهولة الوصول', value: 5 }, { label: '🏡🏡', value: 4 }, { label: 'ความเงียบ', value: 4 }, { label: '静かな朝', value: 3 }],
    crowd: many(80, (i) => [`word number ${i}`, 90 - i]),
  }
  const count = { one: 1, same: 12, odd: 4, far: 3, holes: 1, wide: 2, long: 2, script: 4 }
  for (const [name, data] of Object.entries(cases)) {
    await use({ data }, 900); d = await drawn(p)
    ok(`${name}: drawn, none on another`, !clear(d) && d.words.every(({ bad, size }) => !bad && size >= 12) && (count[name] === undefined ? d.words.length > 30 : d.words.length === count[name]), `${d.words.length} ${clear(d)}`)
    if (name === 'long') await p.locator(S).press('Home')
    if (name === 'long') ok('one that has no room on a line is cut, and is read whole', d.words[0].cut && d.page <= 1000 && (await text(p)).length > 100, `${d.page} ${await text(p)} ${JSON.stringify(d.words[0])}`)
    if (name === 'holes') { const t = await p.evaluate(() => [...document.querySelectorAll('#mine tbody tr')].map((r) => r.textContent).join()); ok('the table has all', t.startsWith('some3,none0,less-4,null,text'), t) }
  }
  await use({ data: cases.one, height: 40 }, 300); d = await drawn(p); ok('a height of little', d.h === 40 && !clear(d)); await use({ data: cases.crowd, height: 0 }, 300); ok('a height of nothing is the usual', (await drawn(p)).h === 280)
  await use({ data: [] }, 300); ok('emptied', (await p.locator(S).count()) === 0 && (await p.evaluate(() => /Nothing here/.test(document.body.innerText))))
  await use({ format: { style: 'unit', unit: 'percent' }, locale: 'de', active: 1, valueLabel: 'Anzahl', wordLabel: 'Wort' }, 300); ok('your words and numbers, and the one you say', /^quiet: 64\s?%$/.test(await text(p)) && (await drawn(p)).lens.length === 2 && (await p.evaluate(() => document.querySelector('#mine thead').textContent)) === 'WortAnzahl', await text(p))
  await use({ active: 99 }, 300); ok('one that is not there: no glass', (await drawn(p)).lens.length === 0)
  ok('what is yours arrives', (await p.evaluate(() => document.getElementById('mine').style.marginTop)) === '7px'); await p.done()

  const no = await open('word-cloud/Refusing', { nogl: true }); await no.locator('[data-word="1"]').hover({ force: true }); await settle(no, 200); ok('refused: told, and nothing is read', (await told(no)).startsWith('[1') && (await drawn(no)).lens.length === 0); await no.done()
  const ag = await open('word-cloud/Again', { nogl: true }); await settle(ag, 700); const a0 = await drawn(ag); await settle(ag, 300); ok('words written in render stand still', JSON.stringify(a0.words) === JSON.stringify((await drawn(ag)).words)); await ag.done()
  // A phrase nearly as wide as the cloud: its pane has no room beside it.
  for (const width of [330, 360, 640]) for (const label of ['apricot jam', 'warm bread in the morning']) {
    const q = await open('word-cloud/Driven', { nogl: true, width }); await q.evaluate((label) => window.use({ data: [{ label, value: 60 }, { label: 'garden', value: 20 }, { label: 'slow', value: 9 }] }), label); await settle(q, 500)
    await q.keyboard.press('Tab'); await q.keyboard.press('Home'); await settle(q, 500); d = await drawn(q); const [lens, pane] = d.lens
    ok(`${label} at ${width}: its pane is whole, inside, and not on the word`, pane && pane.r - pane.l >= 60 && pane.b - pane.t < 90 && pane.t >= -1 && pane.b <= d.h + 1 && pane.l >= -20 && pane.r <= d.w + 20 && (pane.t >= lens.b - 1 || pane.b <= lens.t + 1 || pane.l >= lens.r - 1 || pane.r <= lens.l + 1) && d.page <= width, JSON.stringify([d.lens, d.page])); await q.done()
  }
  const crowd = await open('word-cloud/Many', { nogl: true }); await settle(crowd, 900); d = await drawn(crowd)
  ok('420 words: as many as have room, none on another', d.words.length > 60 && d.words.length <= 300 && !clear(d), `${d.words.length} ${clear(d)}`)
  ok('the largest is still told from the least', Math.max(...d.words.map(({ size }) => size)) >= 18, Math.max(...d.words.map(({ size }) => size)))
  ok('and the largest are there', [0, 1, 2, 3, 4, 5].every((i) => d.words.some((one) => one.i === i))); await crowd.done()
  for (const width of [390, 320]) { const f = await open('word-cloud/Driven', { nogl: true, width, touch: true, dir: width === 320 ? 'rtl' : 'ltr' }); await settle(f, 500); d = await drawn(f); const b = await f.locator(S).locator('..').boundingBox(); await f.touchscreen.tap(b.x + by('garden').x, b.y + by('garden').y); await settle(f, 300); ok(`${width} px: all there, and a tap reads`, d.words.length === 5 && !clear(d) && d.page <= width && (await text(f)) === 'garden: 16' && (await drawn(f)).lens.length === 2, clear(d)); await f.done() }

  for (const reduced of [false, true]) {
    const m = await open('word-cloud/Driven', { reduced }); await settle(m, 600); await m.keyboard.press('Tab'); await m.keyboard.press('End'); await m.evaluate(async () => { for (let k = 0, on = 0; k < 400 && on < 5; k++) { await new Promise((r) => requestAnimationFrame(r)); const [a, b] = ['[data-word="4"]', '[data-glass-reading] [data-glass-host]'].map((q) => { const r = document.querySelector(q)?.getBoundingClientRect(); return r ? r.left + r.width / 2 : NaN }); on = Math.abs(a - b) < 0.5 ? on + 1 : 0 } })
    const film = await m.evaluate(async () => {
      const word = document.querySelector('[data-word="4"]'), host = document.querySelector('[data-glass-reading] [data-glass-host]'), out = []
      window.use({ data: [{ label: 'garden', value: 70 }, { label: 'other', value: 50 }, { label: 'more', value: 30 }, { label: 'the view', value: 20 }, { label: 'slow', value: 40, tone: 'green' }] })
      const from = performance.now()
      while (performance.now() - from < 900) { await new Promise((r) => requestAnimationFrame(r)); const [a, b] = [word, host].map((e) => { const r = e.getBoundingClientRect(); return [(r.left + r.right) / 2, (r.top + r.bottom) / 2] }); out.push({ x: Math.round(a[0]), off: Math.hypot(a[0] - b[0], a[1] - b[1]) }) }
      return out
    })
    const places = new Set(film.map(({ x }) => x))
    ok(reduced ? 'reduced motion: at once' : 'a word goes to its new place, and its glass with it in every frame', reduced ? places.size <= 2 : places.size > 3 && film.length > 5 && film.every(({ off }) => off < 2), JSON.stringify([places.size, film.length, film.map(({ x, off }) => `${x} ${Math.round(off)}`).join()])); await m.done()
  }
}
