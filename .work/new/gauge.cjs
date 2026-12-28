// Gauge: what it says, what the ring shows, and that both follow whatever is put in.
module.exports = async ({ open, ok, settle }) => {
  // The ring as the eye has it: along its middle line C is colour, g grey, . a gap. `at`: every transition held at this many ms.
  const ring = async (p, at, sel = '[role=meter] > span', from = 0.625, whole = 0.75) => {
    if (at !== undefined) await p.evaluate((at) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = at }), at)
    const box = await p.locator(sel).first().boundingBox(), shot = (await p.screenshot({ clip: box })).toString('base64')
    return p.evaluate(async ([s, w, from, whole]) => {
      const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode()
      const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0)
      const o = document.querySelector('svg path').getPointAtLength(0), r = (Math.hypot(o.x, o.y) * i.width) / w; const { data } = x.getImageData(0, 0, i.width, i.height); let out = ''
      for (let n = 1; n < 120; n++) { const t = (from + (n / 120) * whole) * 2 * Math.PI, [a, b, d] = data.subarray(4 * (Math.floor(i.height / 2 - Math.cos(t) * r) * i.width + Math.floor(i.width / 2 + Math.sin(t) * r))); out += Math.max(a, b, d) - Math.min(a, b, d) > 60 ? 'C' : a < 215 ? 'g' : '.' }
      // (Half a pixel at the edge of a gap is no grey.)
      return out.replace(/[Cg]?\.+g?/g, (gap) => (gap[0] === 'C' ? 'C' : '') + '.')
    }, [shot, box.width, from, whole])
  }
  const read = (p) =>
    p.evaluate(() => {
      const m = document.querySelector('[role=meter]')
      const a = (n) => m.getAttribute('aria-' + n)
      const fills = [...m.querySelectorAll('path[pathLength]')]
      return {
        now: a('valuenow'), min: a('valuemin'), max: a('valuemax'), text: a('valuetext'),
        name: (a('labelledby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join(''),
        parts: m.querySelectorAll('mask path').length,
        // (One length: how far along the whole way it ends.)
        part: fills.length === 1 ? 2 - parseFloat(fills[0].style.strokeDashoffset) : -1,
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
  ok('the first piece is full there and the second is not begun', r.part > 0.57 && r.part < 0.6, r.part)
  r = await put(59.999); ok('and not a hair before', /Normal/.test(r.text), r.text)
  r = await put(250); ok('past the end: full, and written as it is', Math.abs(r.part - 1) < 0.001 && /^250/.test(r.text) && r.now === '100', JSON.stringify(r))
  r = await put(-40); ok('before the beginning: empty, no zone', r.part === 0 && r.text === '-40, Target 80' && r.now === '0', JSON.stringify(r))
  r = await put('inf'); ok('endless: full', Math.abs(r.part - 1) < 0.001, JSON.stringify(r))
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
  ok('many quick changes: it ends on the last', /^37/.test(r.text) && /37/.test(await p.evaluate(() => document.querySelector('[role=meter] [aria-hidden=true].grid')?.innerText.replace(/\s/g, '') ?? '')) && Math.abs(r.part - 0.37) < 0.02, JSON.stringify(r))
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

  // One length: no piece shows colour while the one ahead of it is not full. Up, down, and with zones that begin where it stands.
  const whole = (seen) => !/g[.g]*C/.test(seen)
  for (const o of [{ tube: false }, {}]) {
    const n = await open('gauge/Driven', { nogl: true })
    await n.evaluate((o) => (window.use({ target: undefined, ...o }), window.set(12)), o); await settle(n, 900)
    for (const [to, first] of [[94, 'up'], [3, 'down']]) {
      await n.evaluate((v) => window.set(v), to); await settle(n, 30)
      const seen = []; for (const ms of [60, 140, 240, 400]) seen.push(await ring(n, ms))
      ok(`${o.tube === false ? 'plain' : 'no WebGL2'}, ${first}: it fills as one length`, seen.every(whole) && seen.some((x) => /C/.test(x) && /g/.test(x)), seen.join('\n'))
      await n.evaluate(() => document.getAnimations().forEach((a) => a.finish())); await settle(n, 60)
    }
    await n.evaluate(() => window.set(60)); await settle(n, 900); const edge = await ring(n)
    ok('where a zone begins, the one before it is full and it has none', /^C+\.+g+\.+g+$/.test(edge), edge)
    await n.evaluate(() => window.set(61)); await settle(n, 900); ok('and a hair on, it has a little', /^C+\.+C+g+\.+g+$/.test(await ring(n)), await ring(n))
    // The colour takes as long as the fill of a plain ring says: .15 s.
    ok('the colour fades', /stroke 0?\.15s/.test(await n.evaluate(() => document.querySelector('path[pathLength]').style.transition)))
    await n.done()
  }
  const steps = await open('gauge/Steps', { nogl: true }); await steps.evaluate(() => window.set(4)); await settle(steps, 30)
  const some = []; for (const ms of [60, 140, 240, 400]) some.push(await ring(steps, ms, '[role=progressbar]', 0, 1))
  ok('Progress Circle in steps: one length too', some.every(whole) && some.some((x) => /C/.test(x) && /g/.test(x)), some.join('\n'))
  await steps.evaluate(() => document.getAnimations().forEach((a) => a.finish())); await settle(steps, 60); const four = await ring(steps, undefined, '[role=progressbar]', 0, 1); ok('and four of five are four', /^\.*(C+\.+){4}g+\.*$/.test(four), four); await steps.done()

  // A figure with no room is cut at its end: the digits stay. Eight characters at `md` are 12 px.
  for (const dir of ['ltr', 'rtl']) {
    const f = await open('gauge/Words', { nogl: true, dir })
    const at = await f.evaluate(() => [...document.querySelectorAll('[role=meter]')].map((m) => { const hole = m.querySelector('.rounded-full'), a = hole.getBoundingClientRect(), b = hole.firstElementChild.getBoundingClientRect(); return { before: a.left - b.left, size: getComputedStyle(hole).fontSize, over: b.width - a.width } }))
    ok(`${dir}: a long figure begins inside the ring`, at.every((x) => x.before <= 0.5) && at.some((x) => x.over > 5), JSON.stringify(at)); ok(`${dir}: eight characters at md are 13 px, and fit`, at[2].size === '13px' && at[2].over <= 0, JSON.stringify(at[2]))
    await f.done()
  }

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
  // The colour of another zone comes in over .15 s there as well: on the way it is neither.
  await g.evaluate(() => window.set(59)); await settle(g, 1500)
  const mid = await g.evaluate(async () => { const c = document.querySelector('[role=meter] canvas'), P = CanvasRenderingContext2D.prototype, stroke = P.stroke, seen = []; P.stroke = function () { seen.push([this.strokeStyle, this.globalAlpha]); return stroke.call(this) }; window.set(61); await new Promise((r) => setTimeout(r, 900)); P.stroke = stroke; return seen })
  ok('with glass: the colour fades to the next zone\'s', mid.some(([c, a]) => c === '#ff8d28' && a > 0 && a < 1) && mid.at(-1)[1] === 1 && !mid.slice(-3).some(([c]) => c === '#34c759'), JSON.stringify(mid.slice(0, 12)))
  await g.done()
}
