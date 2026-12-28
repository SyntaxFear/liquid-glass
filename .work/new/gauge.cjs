// Gauge: what it says, what the ring shows, and that both follow whatever is put in.
module.exports = async ({ open, ok, settle }) => {
  const read = (p) =>
    p.evaluate(() => {
      const m = document.querySelector('[role=meter]')
      const a = (n) => m.getAttribute('aria-' + n)
      const fills = [...m.querySelectorAll('path[pathLength]')]
      return {
        now: a('valuenow'), min: a('valuemin'), max: a('valuemax'), text: a('valuetext'),
        name: (a('labelledby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join(''),
        parts: fills.length,
        part: fills.reduce((n, f) => n + (2 - parseFloat(f.style.strokeDashoffset)), 0),
        colour: fills[0]?.getAttribute('stroke'),
        dots: m.querySelectorAll('circle').length,
        seen: m.innerText,
        nan: /NaN|undefined|Infinity/.test(m.outerHTML),
      }
    })
  const p = await open('gauge/Driven', { nogl: true })
  const put = async (v) => { await p.evaluate((v) => window.set(v === 'none' ? undefined : v === 'NaN' ? NaN : v === 'inf' ? Infinity : v), v); await settle(p, 60); return read(p) }
  const use = async (o) => { await p.evaluate((o) => window.use(o), o); await settle(p, 60); return read(p) }
  let r = await read(p)
  ok('its name, value, zone and target are said', r.name === 'Core' && r.text === '20, Normal, Target 80' && r.now === '20', JSON.stringify(r))
  ok('the ring is parted at the two zones inside it, and has the dot', r.parts === 3 && r.dots === 1, JSON.stringify(r))
  ok('the fill is green in the first zone', r.colour === '#34c759', r.colour)
  r = await put(60); ok('a zone begins at its own value', /Warm/.test(r.text) && r.colour === '#ff8d28' && /Warm/.test(r.seen), JSON.stringify(r))
  ok('the first piece is full there and the second is not begun', Math.abs(r.part - 1) < 0.01, r.part)
  r = await put(59.999); ok('and not a hair before', /Normal/.test(r.text), r.text)
  r = await put(250); ok('past the end: full, and written as it is', Math.abs(r.part - 3) < 0.001 && /^250/.test(r.text) && r.now === '100', JSON.stringify(r))
  r = await put(-40); ok('before the beginning: empty, no zone', r.part === 0 && r.text === '-40, Target 80' && r.now === '0', JSON.stringify(r))
  r = await put('inf'); ok('endless: full', Math.abs(r.part - 3) < 0.001, JSON.stringify(r))
  for (const v of [null, 'none', 'NaN']) { r = await put(v); ok(`${v}: a dash and "No data"`, r.part === 0 && r.text === 'No data, Target 80' && /–/.test(r.seen) && !r.nan, JSON.stringify(r)) }
  const tall = () => p.evaluate(() => document.querySelector('[role=meter]').offsetHeight)
  const h = await tall(); r = await put(0)
  ok('zero is not nothing', /^0, Normal/.test(r.text) && r.part === 0, JSON.stringify(r)); ok('nothing moves as the value comes', h === (await tall()), `${h} → ${await tall()}`)
  r = await put(-0.0001); ok('no minus zero with whole numbers', !/^-0/.test((await use({ format: { maximumFractionDigits: 0 }, min: -10 })).text), r.text)
  await put(15)
  r = await use({ min: -20, max: 40, zones: [] }); ok('from below zero', Math.abs(r.part - 35 / 60) < 0.01 && r.min === '-20', JSON.stringify(r))
  r = await use({ min: 10, max: 10 }); ok('a scale of no length: empty, no error', r.part === 0 && !r.nan && r.dots === 0, JSON.stringify(r))
  r = await use({ min: 50, max: 10 }); ok('max under min: empty, no error', r.part === 0 && !r.nan, JSON.stringify(r))
  r = await use({ min: 10, max: 20, format: { style: 'percent' }, target: undefined, zones: [] }); ok('as a percentage it is the way between the ends', r.text === '50%' && /0%[\s\S]*100%/.test(r.seen), JSON.stringify(r))
  r = await use({ format: { style: 'currency', currency: 'EUR' }, locale: 'de-DE', target: undefined, zones: [] }); ok('money in a language', /^15,00\s€$/.test(r.text), r.text)
  r = await use({ locale: 'ar-EG', target: undefined, zones: [] }); ok('digits of another script', r.text === '١٥', r.text)
  r = await use({ zones: [{ from: 85, label: 'C' }, { from: 0, label: 'A' }, { from: 10, label: 'B' }, { from: null, label: 'x' }].map((z) => ({ ...z })) }); ok('zones in any order', /B/.test(r.text), r.text)
  r = await use({ zones: Array.from({ length: 300 }, (_, i) => ({ from: i / 3, label: `z${i}` })) }); ok('more zones than there is room for', r.parts > 3 && r.parts < 40 && /z45/.test(r.text), `${r.parts} ${r.text}`)
  r = await use({ zones: [{ from: 12, label: 'same' }, { from: 12, label: 'same' }] }); ok('two zones alike', r.parts === 2 && /same/.test(r.text), JSON.stringify(r))
  r = await use({ target: 500 }); ok('a target off the scale is not drawn and not said', r.dots === 0 && !/Target/.test(r.text), JSON.stringify(r))
  r = await use({ target: 0 }); ok('a target of zero is one', r.dots === 1 && /Target 0/.test(r.text), JSON.stringify(r))
  r = await use({ showValue: false, showRange: false }); ok('the value can be left out for the eye, and is still said', !/15/.test(r.seen) && /^15/.test(r.text), JSON.stringify(r))
  const mine = await p.evaluate(() => { const m = document.querySelector('[role=meter]'); return m.id === 'mine' && 'mine' in m.dataset && m.style.marginTop === '7px' && window.ref === m && m.className.includes('self-start') })
  ok('id, data, style, class and ref of the user arrive', mine)
  await use({})
  // Fifty values in a breath: it ends on the last one, in what is seen and what is said.
  await p.evaluate(async () => { for (let i = 0; i <= 50; i++) { window.set(i % 2 ? 100 - i : i); await new Promise((r) => setTimeout(r, 12)) } window.set(37) })
  await settle(p, 1500); r = await read(p)
  ok('many quick changes: it ends on the last', /^37/.test(r.text) && /37/.test(await p.evaluate(() => document.querySelector('[role=meter] [aria-hidden=true].grid')?.innerText.replace(/\s/g, '') ?? '')) && Math.abs(r.part - 37 / 60) < 0.02, JSON.stringify(r))
  await p.done()

  // The fill is on its way for a while, never past the piece, and turns round from where it is.
  const m = await open('gauge/Driven', { nogl: true })
  await m.evaluate(() => window.use({ zones: [] })); await settle(m, 900)
  const at = () => m.evaluate(() => 2 - parseFloat(getComputedStyle(document.querySelector('path[pathLength]')).strokeDashoffset))
  await m.evaluate(() => window.set(90)); await settle(m, 200); const a = await at(); await m.evaluate(() => window.set(10)); const b = await at(); await settle(m, 1000); const c = await at()
  ok('it springs, and turns round from where it is', a > 0.25 && a < 0.89 && Math.abs(a - b) < 0.2 && Math.abs(c - 0.1) < 0.005, [a, b, c].join())
  await m.done()
  const s = await open('gauge/Driven', { nogl: true, reduced: true })
  await s.evaluate(() => (window.use({ zones: [] }), window.set(90))); await settle(s, 40)
  ok('reduced motion: there at once', Math.abs((await s.evaluate(() => 2 - parseFloat(getComputedStyle(document.querySelector('path[pathLength]')).strokeDashoffset))) - 0.9) < 0.001)
  await s.done()

  // Words and figures stay in their places at every size.
  for (const [scene, o] of [['Long', { width: 320 }], ['Long', { width: 320, dir: 'rtl' }], ['Empty', {}], ['Own', {}]]) {
    const q = await open(`gauge/${scene}`, { nogl: true, ...o })
    const bad = await q.evaluate(() => [...document.querySelectorAll('[role=meter]')].flatMap((m) => {
      const out = [], ring = m.querySelector('svg').getBoundingClientRect(), hole = m.querySelector('.rounded-full'), h = hole.getBoundingClientRect()
      if (hole.scrollWidth > hole.clientWidth + 1) out.push(`the figure is ${hole.scrollWidth} in ${hole.clientWidth}`)
      const kids = [...m.children].filter((k) => k.tagName !== 'STYLE').map((k) => k.getBoundingClientRect())
      kids.slice(1).forEach((k, i) => k.top < kids[i].bottom - 0.5 && out.push('parts lie over each other'))
      if (ring.width < 60 || h.width < 30) out.push('squeezed')
      if (m.getBoundingClientRect().right > innerWidth + 0.5) out.push('wider than the page')
      return out
    }))
    ok(`${scene} ${o.width ?? ''} ${o.dir ?? ''}: nothing is cut, squeezed or laid over`, !bad.length, bad.join(' | '))
    if (scene === 'Own') ok('named by aria-label; children stand in the middle and the value is still said', await q.evaluate(() => { const [a, b] = document.querySelectorAll('[role=meter]'); return a.getAttribute('aria-label') === 'Load' && /GPU/.test(b.innerText) && b.getAttribute('aria-valuetext') === '50' }))
    await q.done()
  }
  // With glass: the canvas draws, the colour of a zone and none without a value.
  const g = await open('gauge/Driven', { wait: 1800 })
  const orange = async () => { const shot = (await g.locator('[role=meter] canvas').first().screenshot()).toString('base64'); return g.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (d[k] > 190 && d[k + 1] > 80 && d[k + 1] < 175 && d[k + 2] < 90) n++; return n }, shot) }
  await g.evaluate(() => window.set(75)); await settle(g, 1600); const on = await orange(); await g.evaluate(() => window.set(null)); await settle(g, 1600); const off = await orange()
  ok('with glass: orange in the warm zone, none without a value', on > 300 && off < 10, `${on} → ${off}`)
  await g.done()
}
