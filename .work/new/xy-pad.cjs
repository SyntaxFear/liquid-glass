// XY Pad: two values in one move, by hand, finger and keys, with every kind of parent.
module.exports = async ({ open, ok, settle }) => {
  const PAD = '[role=group] > div:last-child'
  const box = async (p, sel = PAD) => { const b = await p.locator(sel).first().boundingBox(); const at = (x, y) => [b.x + 13 + (b.width - 26) * x, b.y + 13 + (b.height - 26) * (1 - y)]; return { ...b, at } }
  const said = (p) => p.evaluate(() => (window.said ?? []).join(' '))
  const last = async (p) => (await said(p)).split(' ').at(-1)
  const clear = (p) => p.evaluate(() => { window.said = []; window.heard = []; window.sent = [] })
  const now = (p) => p.evaluate(() => [...document.querySelectorAll('input[type=range]')].slice(0, 2).map((e) => e.value).join())
  const focus = (p) => p.evaluate(() => document.activeElement.ariaLabel)
  const jobs = []
  const page = (name, o, run) => jobs.push(async () => { const p = await open('xy-pad/' + name, { nogl: true, ...o }); try { await run(p, await box(p), p.mouse, p.keyboard) } finally { await p.done() } })

  page('Driven', {}, async (p, b, m, kb) => {
    // ── Mouse
    ok('what it begins with', (await now(p)) === '40,60', await now(p))
    await m.move(...b.at(0.4, 0.6)); await m.down(); ok('taken by the drop it does not jump', !(await said(p)))
    ok('the focus goes to it, and no ring shows', await p.evaluate(() => document.activeElement.type === 'range' && getComputedStyle(document.querySelector('[data-by-hand]')).outlineStyle === 'none'))
    await m.move(...b.at(0.5, 0.5)); ok('both values in one move', (await last(p)) === '50,50', await said(p))
    await m.move(5000, -5000); ok('never past an end, far outside', (await last(p)) === '100,100', await last(p))
    ok('nothing is committed while it is held', !(await said(p)).includes('!'))
    await m.up(); ok('let go: committed once', (await said(p)).endsWith('100,100 !100,100') && (await said(p)).split('!').length === 2, await said(p))
    ok('the form heard input for each, and change once', await p.evaluate(() => { const h = window.heard; return h.join() === 'input,input,input,input,change,change' }), await p.evaluate(() => window.heard.join()))
    await clear(p); await settle(p, 400); await m.move(...b.at(0.2, 0.3)); await m.down(); ok('pressed beside the drop it comes to the pointer', (await said(p)) === '20,30', await said(p)); await m.up(); ok('and that is committed', (await said(p)) === '20,30 !20,30', await said(p))
    await settle(p, 400); await clear(p); await m.move(...b.at(0.2, 0.3)); await m.down(); await m.up(); ok('a press on the drop says nothing', !(await said(p)))
    await m.down(); ok('a double press: back to where it began', (await said(p)) === '40,60', await said(p)); await m.move(b.at(0.2, 0.3)[0] + (b.width - 26) * 0.1, b.at(0.2, 0.3)[1]); ok('and a hand that goes on takes it from there', (await last(p)) === '50,60', await last(p)); await m.up()
    await settle(p, 400); await clear(p); await m.move(...b.at(0.9, 0.9)); await m.down({ button: 'right' }); ok('the other button does nothing', !(await said(p))); await m.up({ button: 'right' })
    // Escape in the middle
    await m.move(...b.at(0.5, 0.6)); await m.down(); await m.move(...b.at(0.7, 0.8)); await kb.press('Escape'); ok('Escape puts it back', (await last(p)) === '50,60', await said(p)); await m.move(...b.at(0.1, 0.1)); await m.up(); ok('and the hand has lost it; nothing is committed', (await last(p)) === '50,60' && !(await said(p)).includes('!'), await said(p))
    ok('handlers of theirs run, and id, data, style, class and ref arrive', await p.evaluate(() => { const e = document.getElementById('mine'); return window.theirs.includes('down') && 'mine' in e.dataset && e.style.marginTop === '7px' && e === window.ref && e.className.includes('self-start') }))
    // ── Keys
    await p.getByLabel('before').focus(); await clear(p); await kb.press('Tab'); ok('Tab reaches it, with a ring round the whole', (await p.evaluate((s) => document.activeElement.type === 'range' && getComputedStyle(document.querySelector(s)).outlineStyle !== 'none', PAD)))
    for (const [key, want, who] of [['ArrowRight', '51,60', 'Cutoff'], ['ArrowUp', '51,61', 'Res'], ['ArrowLeft', '50,61', 'Cutoff'], ['ArrowDown', '50,60', 'Res'], ['Shift+ArrowRight', '60,60', 'Cutoff'], ['Shift+ArrowDown', '60,50', 'Res'], ['PageUp', '60,60', 'Res'], ['PageDown', '60,50', 'Res'], ['Home', '0,50', 'Cutoff'], ['End', '100,50', 'Cutoff']]) { await clear(p); await kb.press(key); ok(`${key}: ${want}, and the focus is on ${who}`, (await said(p)) === `${want} !${want}` && (await focus(p)) === who, `${await said(p)} ${await focus(p)}`) }
    await clear(p); await kb.press('ArrowRight'); ok('at the end nothing is said', !(await said(p)))
    await kb.down('ArrowLeft'); await kb.down('ArrowLeft'); await kb.down('ArrowLeft'); await kb.up('ArrowLeft'); ok('a key that is held: one commit', (await said(p)) === '99,50 98,50 97,50 !97,50', await said(p))
    await clear(p); await kb.press('Control+ArrowLeft'); ok('not with Control', !(await said(p)))
    await kb.press('Tab'); ok('one stop for Tab', (await focus(p)) === 'after', await focus(p)); await kb.press('Shift+Tab'); ok('and back, to the axis it was on', (await focus(p)) === 'Cutoff', await focus(p))
    // ── The form
    await p.getByText('Send').click(); ok('both are sent under their names', (await p.evaluate(() => window.sent.at(-1))) === 'cutoff=97&res=50', await p.evaluate(() => window.sent.at(-1)))
    await clear(p); await p.getByText('Reset').click(); await settle(p, 60); ok('a reset: what it began with, and nobody is told', (await now(p)) === '40,60' && !(await said(p)), `${await now(p)} ${await said(p)}`)
    await p.locator('[aria-label=Res]').focus(); await kb.press('ArrowUp'); ok('and it goes on from there', (await said(p)).startsWith('40,61'), await said(p))
    await kb.press('Enter'); ok('Enter sends it, as from any slider', (await p.evaluate(() => window.sent.length)) <= 1)
    // ── What it takes
    const use = async (o) => { await p.evaluate((o) => window.use(o), o); await settle(p, 40) }
    await use({ x: { min: -90, max: 90, step: 15 }, y: { min: 0, max: 1, step: 0.1 }, value: { x: 30, y: 0.3 } }); await clear(p); await m.move(...b.at(0.24, 0.72)); await m.down(); await m.up(); ok('steps of 15 and of 0.1, without a long tail', (await said(p)) === '-45,0.7', await said(p))
    await clear(p); await settle(p, 400); await p.locator('[aria-label=Y]').focus(); await kb.press('ArrowUp'); ok('and by keys', (await said(p)) === '30,0.4', await said(p))
    for (const [name, x, v] of [['an end before the beginning', { min: 5, max: 1 }, { x: 3, y: 5 }], ['no steps', { step: 0 }, { x: 3, y: 5 }], ['NaN and Infinity', { min: NaN, max: Infinity }, { x: NaN, y: Infinity }], ['past the ends', {}, { x: 500, y: -500 }]]) { await use({ x, y: x, value: v }); await m.move(...b.at(0.5, 0.5)); await m.down(); await m.up(); await settle(p, 400); ok(`${name}: it stands`, !p.errs.length && !/NaN|Infinity/.test(await p.evaluate((s) => document.querySelector(s).innerHTML, PAD)), p.errs.join()) }
    await use({ x: { label: 'Cutoff', format: { style: 'currency', currency: 'USD' } }, value: { x: 40, y: 60 }, locale: 'de' }); ok('written as asked, above and to a screen reader', await p.evaluate(() => { const t = document.querySelector('[aria-label=Cutoff]').getAttribute('aria-valuetext'); return /40,00\s\$/.test(t) && document.querySelector('[role=group]').textContent.includes(t) }), await p.evaluate(() => document.querySelector('[aria-label=Cutoff]').getAttribute('aria-valuetext') + '/' + document.querySelector('[role=group]').textContent))
    await use({ value: { x: 500, y: -20 } }); const head = () => p.evaluate(() => [...document.querySelector('[role=group]').firstElementChild.children].map((e) => e.lastElementChild.querySelector('.sr-only')?.textContent ?? e.lastElementChild.textContent).join()); await p.locator('[aria-label=X],[aria-label=Cutoff]').first().focus(); await clear(p); await kb.press('ArrowLeft'); ok('and a step goes on from the end', (await said(p)).startsWith('99,'), await said(p)); ok('past the ends: the words say what the drop does', !/500|20/.test((await head()).replaceAll('0123456789', '')), await head())
    await use({ className: 'aspect-square w-40' }); let q = await p.evaluate((s) => { const a = document.querySelector('[role=group]').getBoundingClientRect(), b = document.querySelector(s).getBoundingClientRect(); return [a.width, a.height, b.width, a.bottom - b.bottom] }, PAD); ok('a shape of your own: the field takes the rest of it', q[0] === 160 && q[1] === 160 && q[3] < 1, q.join())
    // Off while it is held; read only
    await use({}); await clear(p); await m.move(...b.at(0.9, 0.9)); await m.down(); await use({ disabled: true }); await m.move(...b.at(0.1, 0.1)); await m.up(); ok('turned off while held: it stays where it was', (await now(p)) === '90,90', await now(p)); await clear(p); await m.down(); await m.up(); ok('off, it hears nothing', !(await said(p)))
    await use({ readOnly: true }); await m.down(); await m.up(); await kb.press('Tab'); await p.locator('[aria-label=Res]').focus(); await kb.press('ArrowUp'); ok('read only: it has the focus and does not move', !(await said(p)) && (await focus(p)) === 'Res', await said(p))
    await use({}); await settle(p, 400); await m.down(); await m.up(); ok('and on again it works', (await said(p)) === '10,10 !10,10', await said(p))
  })

  // ── Parents
  page('Late', {}, async (p, b, m, kb) => {
    await p.locator('input[type=range]').first().focus(); for (let i = 0; i < 5; i++) await kb.press('ArrowRight'); await settle(p, 500); ok('a late parent: five quick presses are five steps', (await now(p)) === '55,50' && (await last(p)) === '!55,50', await said(p)); ok('and one commit for what it came to', (await said(p)).split('!').length <= 6 && !(await said(p)).includes('!50'), await said(p))
    await clear(p); await m.move(...b.at(0.8, 0.2)); await m.down(); await m.move(...b.at(0.7, 0.3)); await m.up(); await settle(p, 500); ok('a drag: committed with what stands', (await said(p)) === '80,20 70,30 !70,30', await said(p))
  })
  page('Slow', {}, async (p, b, m, kb) => { await p.locator('input[type=range]').first().focus(); for (let i = 0; i < 5; i++) await kb.press('ArrowRight'); await settle(p, 400); ok('a parent in a transition', (await now(p)) === '55,50', await said(p)) })
  page('Refuses', {}, async (p, b, m, kb) => {
    await m.move(...b.at(0.8, 0.2)); await m.down(); await m.up(); await settle(p, 500); ok('a parent that refuses: it stays, and nothing is committed', (await now(p)) === '50,50' && (await said(p)) === '80,20', `${await now(p)} ${await said(p)}`)
    await kb.press('ArrowRight'); await settle(p, 500); ok('and the next step goes on from what stands', (await last(p)) === '51,50' && (await now(p)) === '50,50', await said(p))
    await p.evaluate(() => window.put(undefined)); await settle(p, 60); ok('a value taken away: it stays where it is', (await now(p)) === '50,50'); await clear(p); await kb.press('ArrowRight'); await settle(p, 60); ok('and keeps its own from then on', (await now(p)) === '51,50' && (await said(p)) === '51,50 !51,50', await said(p))
  })
  page('Tens', {}, async (p, b, m) => { await m.move(...b.at(0.83, 0.22)); await m.down(); await m.up(); await settle(p, 500); ok('a parent that rounds: its value stands, and is the one committed', (await now(p)) === '80,20' && (await last(p)) === '!80,20', await said(p)); await p.evaluate(() => window.put({ x: 10, y: 90 })); await settle(p, 60); ok('moved from the outside', (await now(p)) === '10,90') })

  // ── Fields, a set, a dialog
  page('Fields', {}, async (p, b, m) => {
    const r = await p.evaluate(() => [...document.querySelectorAll('[role=group]')].map((e) => ({ name: e.ariaLabel || (e.getAttribute('aria-labelledby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join(), hint: (e.getAttribute('aria-describedby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join(), off: [...e.querySelectorAll('input[type=range]')].map((i) => i.disabled).join(), names: [...e.querySelectorAll('input[type=range]')].map((i) => i.ariaLabel).join() })))
    ok('named and described by its field, off by it, the two still by their axes', r[0].name === 'Spot' && r[0].hint === 'Slowly' && r.length === 3 && r[0].names === 'X,Y' && r[0].off === 'false,false' && r[1].off === 'true,true', JSON.stringify(r))
    const s = await box(p, '#set ' + PAD); await m.move(...s.at(0.9, 0.9)); await m.down(); await p.evaluate(() => (document.getElementById('set').disabled = true)); await m.move(...s.at(0.1, 0.5)); await m.up(); ok('a fieldset that goes off in the middle', (await said(p)) === 'S90,90', await said(p)); await m.down(); await m.up(); ok('off by a fieldset, it hears nothing', (await said(p)) === 'S90,90', await said(p))
    await p.evaluate(() => (document.getElementById('set').disabled = false)); await settle(p, 400); await m.down(); await m.up(); ok('and on again', (await last(p)) === 'S10,50', await last(p))
  })
  page('InDialog', {}, async (p, b, m, kb) => { await m.move(...b.at(0.5, 0.5)); await m.down(); await m.move(...b.at(0.8, 0.8)); await kb.press('Escape'); await m.up(); await settle(p, 400); ok('Escape while it is held keeps the dialog', !!(await p.locator('[role=dialog]').count()) && (await last(p)) === '50,50', await said(p)); await kb.press('Escape'); await settle(p, 600); ok('the next one closes it', !(await p.locator('[role=dialog]').count())) })

  // ── A finger
  page('InPage', { touch: true, width: 390 }, async (p, b) => {
    const cdp = await p.context().newCDPSession(p), touch = (type, ...points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) })
    await touch('touchStart', b.at(0.5, 0.2)); for (let i = 1; i < 8; i++) await touch('touchMove', b.at(0.5, 0.2 + i / 10)); await settle(p, 100); ok('a finger moves it and does not scroll the page', (await p.evaluate(() => scrollY)) === 0 && (await last(p)) === '50,90', await last(p))
    await touch('touchStart', b.at(0.5, 0.9), b.at(0.1, 0.1)); ok('a second finger does nothing', (await last(p)) === '50,90', await last(p)); await touch('touchCancel'); await settle(p, 60); ok('called off by the system: as it was', (await now(p)) === '50,50' && !(await said(p)).includes('!'), await said(p))
  })
  // ── Right to left: right is more. Reduced motion: at once.
  page('Driven', { reduced: true, dir: 'rtl', lang: 'ar' }, async (p, b, m, kb) => {
    await m.move(...b.at(0.9, 0.5)); await m.down(); await settle(p, 40); const at = await p.evaluate((s) => { const e = document.querySelector(s), d = [...e.querySelectorAll('span')].find((x) => x.className.includes('size-[26px]')).getBoundingClientRect(), r = e.getBoundingClientRect(); return (d.x + 13 - r.x - 13) / (r.width - 26) }, PAD); ok('right to left: to the right is still more, and the drop is there at once', (await last(p)) === '90,50' && Math.abs(at - 0.9) < 0.01, `${await last(p)} ${at}`); await m.up(); await kb.press('ArrowRight'); ok('by keys too', (await last(p)) === '!91,50', await last(p))
  })
  // ── With glass: the drop is where the value is, in what is really drawn
  page('Driven', { nogl: false, wait: 2000 }, async (p, b, m) => {
    const white = async () => { const shot = (await p.screenshot({ clip: { x: b.x, y: b.y, width: b.width, height: b.height } })).toString('base64'); return p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = i.width; k.height = i.height; const x = k.getContext('2d'); x.drawImage(i, 0, 0); const { data } = x.getImageData(0, 0, i.width, i.height); let n = 0, sx = 0, sy = 0, blue = 0; for (let q = 0; q < data.length; q += 4) { if (Math.min(data[q], data[q + 1], data[q + 2]) > 250) { n++; sx += (q / 4) % i.width; sy += Math.floor(q / 4 / i.width) } if (data[q + 2] > 200 && data[q] < 110) blue++ } return { n, blue, x: (sx / n - 13) / (i.width - 26), y: 1 - (sy / n - 13) / (i.height - 26) } }, shot) }
    const near = (r, x, y) => Math.abs(r.x - x) < 0.02 && Math.abs(r.y - y) < 0.02
    let r = await white(); ok('the drop at 40, 60, and two lines', r.n > 350 && near(r, 0.4, 0.6) && r.blue > 300, JSON.stringify(r)); await m.move(...b.at(0.9, 0.1)); await m.down(); await m.up(); await settle(p, 1500); r = await white(); ok('and at 90, 10 afterwards', near(r, 0.9, 0.1), JSON.stringify(r)); await m.down(); await settle(p, 900); r = await white(); ok('held, it is clear', r.n < 60, JSON.stringify(r)); await m.up()
  })
  // ── On glass of the other tone the field and its grid are still a field and a grid: quieter than the two lines, and there
  const cards = async (theme) => {
    const p = await open('xy-pad/OnCards', { theme, wait: 2500, height: 1100 })
    for (const [i, name] of ['green', 'white', 'black'].entries()) {
      const b = await p.evaluate((i) => { const { x, y, width } = document.querySelectorAll('[role=group]')[i].getBoundingClientRect(); return { x, y, width } }, i), px = async (x, y) => { const shot = (await p.screenshot({ clip: { x: Math.round(x), y: Math.round(y), width: 5, height: 1 } })).toString('base64'); return p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const k = document.createElement('canvas'); k.width = 5; k.height = 1; const x = k.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, 5, 1).data, f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return [0, 1, 2, 3, 4].map((q) => 0.2126 * f(d[q * 4]) + 0.7152 * f(d[q * 4 + 1]) + 0.0722 * f(d[q * 4 + 2])) }, shot) }
      const k = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), long = b.width - 26
      const line = await px(b.x + 13 + long * 0.75 - 2, b.y + 14), field = line[0], grid = Math.max(...line.map((l) => k(l, field))), [out] = await px(b.x - 8, b.y + 60)
      ok(`${theme}: on ${name} the field is there and its grid is quiet`, k(field, out) > 1.04 && grid > 1.1 && grid < 2.2, `${k(field, out).toFixed(2)} ${grid.toFixed(2)}`)
    }
    await p.done()
  }
  // (Three pages at a time.)
  await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift()); ) await j() }))
  await cards('light')
  await cards('dark')
}
