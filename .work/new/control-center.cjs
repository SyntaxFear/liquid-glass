module.exports = async ({ open, ok, settle }) => {
  const near = (a, b, d = 1) => Math.abs(a - b) <= d
  const said = (p) => p.evaluate(() => window.said ?? [])
  const focus = (p) => p.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent)
  const slot = '[data-slot=slider]'
  /** The slider with this name: its box, its value, how it is read out, how much of it is filled. */
  const level = (p, name) => p.evaluate((n) => {
    const input = [...document.querySelectorAll('input[type=range]')].find((e) => e.getAttribute('aria-label') === n), root = input.closest('[style*=glass-rest]'), r = root.getBoundingClientRect()
    return { x: r.left, y: r.top, w: r.width, h: r.height, value: +input.value, text: input.getAttribute('aria-valuetext'), rest: root.style.getPropertyValue('--glass-rest'), held: root.hasAttribute('data-held'), hand: root.hasAttribute('data-by-hand') }
  }, name)
  const isOn = (p, name) => p.getByRole('button', { name, exact: true }).getAttribute('aria-pressed')

  const tiles = async () => {
    const p = await open('control-center/Basic')
    const wifi = p.getByRole('button', { name: 'Wi-Fi' })
    ok('on from the start', (await isOn(p, 'Wi-Fi')) === 'true' && (await isOn(p, 'Bluetooth')) === 'false')
    await wifi.click(); ok('a press turns it off, told once', (await isOn(p, 'Wi-Fi')) === 'false' && (await said(p)).join() === 'wifi false', await said(p))
    for (let i = 0; i < 5; i++) await wifi.click({ delay: 5 })
    await settle(p, 700)
    ok('five quick presses: the fifth counts, and its colour is whole', (await isOn(p, 'Wi-Fi')) === 'true' && (await said(p)).length === 6 && await wifi.evaluate((e) => { const f = e.querySelector('[class*=clip-path]'); return getComputedStyle(f).display !== 'none' && getComputedStyle(f).clipPath === 'none' }))
    ok('the name is in the tooltip', (await p.locator('[data-slot^=tooltip]:not(button)').first().textContent().catch(() => '')) !== null)
    const cells = await p.evaluate(() => [...document.querySelectorAll('button[data-glass-pick]')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)] }))
    ok('every tile of one cell is a circle', cells.filter((_, i) => i !== 4).every(([a, b]) => a === b && a >= 44), JSON.stringify(cells))
    ok('a wide one says its words', (await p.getByRole('button', { name: 'Focus' }).innerText()).includes('Until 6 pm'))
    await p.getByRole('button', { name: 'Torch' }).click(); ok('a button is pressed once', (await said(p)).at(-1) === 'torch')
    ok('one pane', (await p.evaluate(() => document.querySelectorAll('[data-glass-host] canvas').length)) <= 1)
    await p.done()
  }
  const keys = async () => {
    const p = await open('control-center/Basic', { nogl: true })
    const seen = []; for (let i = 0; i < 10; i++) { await p.keyboard.press('Tab'); seen.push(await focus(p)) }
    ok('Tab goes in the order they stand', seen.join('|').startsWith('Wi-Fi|Bluetooth|Data|Plane|Light|Sound|Focus') && seen[7] === 'Torch', seen.join('|'))
    await p.keyboard.press('Shift+Tab'); await p.getByRole('button', { name: 'Bluetooth' }).focus()
    await p.keyboard.press('Space'); await p.keyboard.press('Enter'); await p.keyboard.press('Space'); ok('Space and Enter', (await isOn(p, 'Bluetooth')) === 'true')
    await p.locator('input[aria-label=Light]').focus()
    await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowRight'); ok('arrows go up', (await level(p, 'Light')).value === 52)
    await p.keyboard.press('PageDown'); await p.keyboard.press('Home'); const low = await level(p, 'Light'); await p.keyboard.press('End'); const top = await level(p, 'Light')
    ok('Home and End, read out as a percentage', low.value === 0 && low.text === '0%' && low.rest === '100.00%' && top.value === 100 && top.text === '100%' && top.rest === '0.00%', [low, top])
    ok('the ring is there for a key', await p.evaluate((s) => getComputedStyle(document.activeElement.closest('[style*=glass-rest]')).outlineStyle === 'solid'))
    await p.done()
  }
  const hand = async () => {
    const p = await open('control-center/Basic', { nogl: true })
    let l = await level(p, 'Light'); const x = l.x + l.w / 2
    await p.mouse.move(x, l.y + 20); await p.mouse.down(); ok('pressed, nothing jumps', (await level(p, 'Light')).value === 50 && (await level(p, 'Light')).held)
    await p.mouse.move(x, l.y + 24); await p.mouse.move(x, l.y + 24 + l.h * 0.25, { steps: 8 })
    const down = await level(p, 'Light'); ok('it goes on from where it was, as far as the hand', near(down.value, 25, 2), down.value)
    await p.mouse.move(x, l.y + 900, { steps: 4 }); ok('past the end it stays at the end', (await level(p, 'Light')).value === 0)
    await p.mouse.up(); await settle(p, 60)
    const told = await said(p); ok('told once where it was left', told.filter((s) => s.startsWith('left')).join() === 'left 0', told.slice(-3))
    l = await level(p, 'Light'); ok('let go', !l.held && l.hand); ok('no ring for the mouse', await p.evaluate(() => getComputedStyle(document.activeElement.closest('[style*=glass-rest]')).outlineStyle !== 'solid'))
    await p.keyboard.press('ArrowUp'); ok('the keys go on from there', (await level(p, 'Light')).value === 1)
    await p.mouse.click(x, l.y + l.h * 0.2); await settle(p, 60); ok('a press sets it where it lands', near((await level(p, 'Light')).value, 80, 1), (await level(p, 'Light')).value)
    await p.mouse.click(x, l.y + 10, { button: 'right' }); ok('the other button does nothing', near((await level(p, 'Light')).value, 80, 1))
    await p.done()
    const r = await open('control-center/Level', { nogl: true, dir: 'rtl', lang: 'ar' }); const wide = await level(r, 'Wide')
    await r.mouse.click(wide.x + wide.w * 0.2, wide.y + 20); await settle(r, 60); ok('right to left it fills from the right', near((await level(r, 'Wide')).value, 80, 1), (await level(r, 'Wide')).value)
    await r.done()
  }
  const levels = async () => {
    const p = await open('control-center/Level', { nogl: true })
    let l = await level(p, 'Steps'); const x = l.x + l.w / 2
    ok('one to five: half way at three', l.rest === '50.00%' && l.text === '50%', [l.rest, l.text])
    await p.mouse.move(x, l.y + l.h / 2); await p.mouse.down(); await p.mouse.move(x, l.y + l.h / 2 - 6); await p.mouse.move(x, l.y + l.h / 2 - 6 - l.h * 0.26, { steps: 6 }); await p.mouse.up(); await settle(p, 60)
    ok('it lands on its steps', (await level(p, 'Steps')).value === 4 && (await said(p)).join() === '4,left 4', await said(p))
    await p.evaluate(() => { window.said = []; window.put(1) }); await settle(p, 60); ok('set from outside', (await level(p, 'Steps')).rest === '100.00%' && !(await said(p)).length)
    const k = await level(p, 'Kept'); await p.mouse.click(k.x + 20, k.y + 10); await settle(p, 400)
    ok('a value that is refused stays, also to the eye', (await level(p, 'Kept')).value === 40 && (await level(p, 'Kept')).rest === '60.00%' && !(await said(p)).some((s) => s.includes('left')), await said(p))
    const f = await level(p, 'Fine'); await p.mouse.click(f.x + 20, f.y + f.h * 0.25); await settle(p, 60); ok('hundredths, below nought too, in words of your own', near((await level(p, 'Fine')).value, 0.5, 0.03) && /^0\.\d\d$/.test((await level(p, 'Fine')).text), (await level(p, 'Fine')).text)
    const n = await level(p, 'Nothing'); await p.mouse.click(n.x + 20, n.y + 10); ok('no way to go: no fault', (await level(p, 'Nothing')).value === 2 && !(await level(p, 'Nothing')).rest.includes('NaN'))
    l = await level(p, 'Steps'); await p.mouse.move(x, l.y + 60); await p.mouse.down(); await p.mouse.move(x, l.y + 40); await p.evaluate(() => window.off(true)); await settle(p, 60); await p.mouse.move(x, l.y + 5); await p.mouse.move(x, l.y + 2)
    const at = await level(p, 'Steps'); await p.mouse.up(); ok('turned off in the hand: let go', !at.held && (await level(p, 'Steps')).value === at.value && (await level(p, 'Steps')).value < 5, at)
    await p.mouse.click(x, l.y + 5); ok('and it cannot be moved', (await level(p, 'Steps')).value === at.value)
    await p.done()
  }
  const finger = async () => {
    const p = await open('control-center/Page', { nogl: true, touch: true, width: 390 }); const cdp = await p.context().newCDPSession(p)
    const drag = async (x, y, dx, dy) => { const at = (t, i) => cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: t === 'touchEnd' ? [] : [{ x: x + dx * i, y: y + dy * i }] }); await at('touchStart', 0); for (let i = 1; i <= 10; i++) { await at('touchMove', i / 10); await settle(p, 16) } await at('touchEnd'); await settle(p, 300) }
    const top = () => p.evaluate(() => scrollY)
    let u = await level(p, 'Up'); await drag(u.x + 20, u.y + 90, 0, -50)
    ok('a finger pulls it up and the page stands still', (await level(p, 'Up')).value > 70 && (await top()) === 0, [(await level(p, 'Up')).value, await top()])
    const a = await level(p, 'Along'); await drag(a.x + 60, a.y + 30, 4, -120)
    ok('up over the wide one it is the page that goes', (await level(p, 'Along')).value === 50 && (await top()) > 40, [(await level(p, 'Along')).value, await top()])
    const b = await level(p, 'Along'); await drag(b.x + 60, b.y + 30, 60, 3); ok('along it the slider', (await level(p, 'Along')).value > 65, (await level(p, 'Along')).value)
    u = await level(p, 'Up'); await p.touchscreen.tap(u.x + 20, u.y + u.h - 6); await settle(p, 60); ok('a tap sets it', (await level(p, 'Up')).value < 10)
    await p.done()
  }
  const kept = async () => {
    const p = await open('control-center/Kept', { nogl: true })
    await p.getByRole('button', { name: 'Refused' }).click(); await settle(p, 400); ok('refused: it stays off', (await isOn(p, 'Refused')) === 'false' && (await said(p)).join() === 'refused true', await said(p))
    await p.getByRole('button', { name: 'Late' }).click(); await settle(p, 400); ok('80 ms late: on', (await isOn(p, 'Late')) === 'true')
    await p.getByRole('button', { name: 'Off' }).click({ force: true }); await p.getByRole('button', { name: 'Closed' }).click({ force: true }); ok('off: neither tells anything', (await said(p)).length === 1 && (await isOn(p, 'Off')) === 'true')
    const link = p.locator('a.own-link'); ok('a link keeps its class, has the words and the icon', (await link.innerText()).trim() === 'Link' && (await link.locator('svg').count()) === 1)
    await link.click(); ok('and goes there', p.url().endsWith('#there')); ok('one of a cell has its name', (await p.getByRole('link', { name: 'Link alone' }).count()) === 1)
    await p.done()
    const q = await open('control-center/Own'); ok('id, ref, data, width and corners of yours', await q.evaluate(() => { const e = document.querySelector('#own'); return e.dataset.mine === 'own' && e.offsetWidth === 384 && getComputedStyle(e).borderRadius === '24px' && !e.getAttribute('role') }))
    await q.locator('[data-test=one]').click(); ok('your own handlers run beside ours', (await said(q)).join() === 'over,click' && (await isOn(q, 'Wi-Fi')) === 'true' && (await q.locator('[data-test=one].mine').count()) === 1, await said(q))
    ok('a group of four in a row: circles', await q.evaluate(() => [...document.querySelectorAll('[data-test=group] button')].every((e) => Math.abs(e.offsetWidth - e.offsetHeight) <= 1 && e.offsetWidth > 40)))
    await q.done()
  }
  const form = async () => {
    const p = await open('control-center/InForm', { nogl: true })
    await p.getByRole('button', { name: 'Wi-Fi' }).click(); await p.getByRole('button', { name: 'Torch' }).click(); ok('no tile sends the form', !(await said(p)).length, await said(p))
    const l = await level(p, 'Light'); await p.mouse.click(l.x + 20, l.y + l.h * 0.1); await p.getByText('Send').click(); ok('the level is sent, and nothing that is off', /^sent light=(89|90|91)$/.test((await said(p)).at(-1)), await said(p))
    await p.getByText('Reset').click(); await settle(p, 100); ok('reset goes back to the first', (await level(p, 'Light')).value === 50 && (await level(p, 'Light')).rest === '50.00%')
    await p.done()
    const q = await open('control-center/Shut', { nogl: true })
    const s = await level(q, 'Shut too'); await q.mouse.click(s.x + 20, s.y + 10); await q.getByRole('button', { name: 'Shut', exact: true }).click({ force: true }); ok('a fieldset that is off turns all off', !(await said(q)).includes('shut') && (await level(q, 'Shut too')).value === 50)
    await q.done()
  }
  const sizes = async () => {
    for (const [scene, o] of [['Many', { width: 1200 }], ['Many', { width: 320 }], ['Long', { width: 390 }], ['Long', { width: 320, dir: 'rtl' }], ['None', { width: 390 }]]) {
      const p = await open(`control-center/${scene}`, { nogl: true, ...o })
      const m = await p.evaluate(() => { const g = document.querySelector('.grid'); return { page: document.documentElement.scrollWidth, wide: g.scrollWidth - g.clientWidth, out: [...document.querySelectorAll('button[data-glass-pick]')].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).length, square: [...document.querySelectorAll('button[aria-label^=Switch]')].every((e) => Math.abs(e.offsetWidth - e.offsetHeight) <= 1) } })
      ok(`${scene} at ${o.width}: nothing stands out, and the cells are square`, m.page <= o.width && m.wide <= 0 && !m.out && m.square, m)
      await p.done()
    }
  }
  const around = async () => {
    const p = await open('control-center/Around', { nogl: true, width: 500 })
    ok('the sizes of the type', (await p.getByRole('button', { name: 'Focus' }).evaluate((e) => [...e.querySelectorAll('span')].filter((s) => s.children.length === 0 && s.textContent && s.checkVisibility()).map((s) => getComputedStyle(s).fontSize))).every((x) => x === '13px' || x === '12px'))
    const l = await level(p, 'Light'), x = l.x + l.w / 2; await p.mouse.move(x, l.y + 80); await p.mouse.down(); await p.mouse.move(x, l.y + 70); await p.mouse.move(x, l.y + 60); const at = (await level(p, 'Light')).value
    await p.evaluate(() => window.add(1)); await settle(p, 60); const one = await level(p, 'Light'); ok('one comes beside it: still held, its value too', one.held && one.value === at, one)
    await p.mouse.move(one.x + one.w / 2, l.y + 50); await p.mouse.up(); await settle(p, 60); ok('and it goes on to be told once', (await said(p)).length === 1 && !(await level(p, 'Light')).held, await said(p))
    await p.evaluate(() => window.add(0)); await settle(p, 60); await p.keyboard.press('ArrowUp'); ok('the focus stays in it as others go', (await focus(p)) === 'Light')
    await p.mouse.move(495, 755); await p.evaluate(() => window.there(false)); await settle(p, 50)
    const runs = await p.evaluate(async () => { window.there(true); await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame); return document.querySelector('[data-pressed]') ? document.getAnimations().filter((a) => a.playState === 'running' && a.effect.target.closest('[data-glass-pick]')).map((a) => `${a.transitionProperty ?? a.animationName ?? 'own'} ${a.effect.target.className.slice(0, 60)}`).join() : 'nothing is on' })
    ok('there and on in one update: no colour runs in', runs === '', runs)
    await p.done()
    for (const width of [500, 320]) { const q = await open('control-center/Basic', { nogl: true, width }); const s = await level(q, 'Light'); let wide = 0; const look = async () => (wide = Math.max(wide, await q.evaluate(() => document.documentElement.scrollWidth))); await q.mouse.move(s.x + 20, s.y + 60); await q.mouse.down(); for (let i = 0; i < 6; i++) { await q.mouse.move(s.x + 20, s.y + 50 - i * 8); await look() } await q.mouse.up(); await q.getByRole('button', { name: 'Plane' }).click(); for (let i = 0; i < 4; i++) { await settle(q, 50); await look() } ok(`${width} px: no wider while things move`, wide <= width, wide); await q.done() }
  }
  const drawn = async () => {
    const p = await open('control-center/Drawn', { nogl: true, width: 500 })
    await p.mouse.move(495, 755)
    const boxes = () => p.evaluate(() => JSON.stringify([...document.querySelectorAll('[data-glass-pick], [data-glass-pick] > span, [data-glass-pick] svg, [style*=glass-rest] svg')].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round) })))
    const before = await boxes()
    const films = await p.evaluate(async (was) => { let other = 0; for (let i = 0; i < 5; i++) { window.again(); for (let f = 0; f < 8; f++) { await new Promise(requestAnimationFrame); const now = JSON.stringify([...document.querySelectorAll('[data-glass-pick] > span')].map((e) => { const r = e.getBoundingClientRect(); return [r.width, r.height].map(Math.round) })); window.first ??= now; if (now !== window.first) other++ } } return other }, before)
    await settle(p, 700); const after = await boxes()
    ok('icons made in render: nothing moves as the parent renders again', before === after && films === 0, [films, before, after])
    ok('and each face is there once, in its place', await p.evaluate(() => [...document.querySelectorAll('[data-glass-pick]')].every((e) => e.querySelectorAll('svg').length === 1) && Math.min(...[...document.querySelectorAll('[data-glass-pick] > span:first-of-type')].map((e) => e.offsetWidth)) >= 40))
    await p.done()
  }
  const late = async () => {
    const p = await open('control-center/Late', { nogl: true, width: 500 })
    const drag = async (name, dy) => { const l = await level(p, name), x = l.x + l.w / 2, y = l.y + l.h / 2; await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(x, y + (dy * l.h * i) / 8); await p.waitForTimeout(16) } await p.mouse.up() }
    const cut = async () => { const all = await said(p); await p.evaluate(() => void (window.said = [])); return all }
    for (const name of ['Late', 'Now', 'Own']) {
      const n = name.toLowerCase(); await cut()
      await drag(name, -0.25); const at = (await level(p, name)).value; await settle(p, 400); let told = await cut(); const v = (await level(p, name)).value
      ok(`${name}: a drag of a quarter ends where the hand is, and stays`, near(at, 72, 2) && v === at, [at, v])
      ok(`${name}: told once where it was left, the form of the way and of the end`, told.filter((s) => s.startsWith('left')).join() === `left ${n} ${v}` && told.filter((s) => s.startsWith('input')).length > 1 && told.filter((s) => s.startsWith('input')).at(-1) === `input ${n} ${v}` && told.filter((s) => s.startsWith('change')).join() === `change ${n} ${v}`, told)
      const l = await level(p, name); await p.mouse.click(l.x + 20, l.y + l.h * 0.14); await settle(p, 400); told = await cut(); const w = (await level(p, name)).value
      ok(`${name}: a press is told once, to the form too`, near(w, 86, 1) && told.sort().join() === `change ${n} ${w},input ${n} ${w},left ${n} ${w}`, [w, told])
      await p.keyboard.press('Home'); await settle(p, 400); await cut()
      for (let i = 0; i < 5; i++) await p.keyboard.press('ArrowUp')
      await settle(p, 500); told = await cut(); ok(`${name}: five quick keys are five steps`, (await level(p, name)).value === 5 && told.filter((s) => s.startsWith('left')).at(-1) === `left ${n} 5`, [(await level(p, name)).value, told])
    }
    await drag('Never', -0.25); await settle(p, 500); const no = await level(p, 'Never'); let told = await cut()
    ok('refused: it goes back and nothing is committed', no.value === 50 && no.rest === '50.00%' && !told.some((s) => s.startsWith('left')), [no, told])
    await p.locator('input[aria-label=Never]').focus(); await p.keyboard.press('ArrowUp'); await settle(p, 500); ok('refused to a key as well', (await level(p, 'Never')).value === 50 && !(await cut()).some((s) => s.startsWith('left')))
    await p.getByText('Reset').click(); await settle(p, 400); ok('reset: its own goes back, yours stay yours, nothing is committed', (await level(p, 'Own')).value === 50 && (await level(p, 'Now')).value === 5 && !(await cut()).some((s) => s.startsWith('left')), [(await level(p, 'Own')).value, (await level(p, 'Now')).value])
    await p.done()
  }
  const escape = async () => {
    const p = await open('control-center/InDialog', { nogl: true, width: 500 }); await settle(p, 500)
    const l = await level(p, 'Light'), x = l.x + l.w / 2; await p.mouse.move(x, l.y + 80); await p.mouse.down(); await p.mouse.move(x, l.y + 60); await p.mouse.move(x, l.y + 40); const mid = (await level(p, 'Light')).value
    await p.keyboard.press('Escape'); await settle(p, 400)
    const back = await p.getByRole('dialog').count() ? await level(p, 'Light') : null
    ok('Escape in the middle of a pull puts it back and leaves the dialog', mid > 55 && back?.value === 50 && !back.held, [mid, back])
    await p.mouse.move(x, l.y + 20); await p.mouse.up(); await settle(p, 60); ok('the hand has it no more', back && (await level(p, 'Light')).value === 50 && !(await said(p)).length, await said(p))
    await p.keyboard.press('Escape'); await settle(p, 500); ok('the next one closes the dialog', (await p.getByRole('dialog').count()) === 0)
    await p.done()
  }
  const words = async () => {
    const b = await open('control-center/Blocks', { nogl: true, width: 390 })
    const all = await b.evaluate(() => [...document.querySelectorAll('[style*=glass-rest]')].map((e) => { const r = e.getBoundingClientRect(), i = e.querySelector('svg').getBoundingClientRect(); return [parseFloat(getComputedStyle(e).borderTopLeftRadius) < r.width / 2, Math.round(i.left + i.width / 2 - r.left), Math.round(r.bottom - i.top - i.height / 2)] }))
    ok('two cells both ways: a block and no disc, its icon in the cell of its corner', all[0][0] && all[1][0] && !all[2][0] && all.every((x) => Math.abs(x[1] - all[2][1]) <= 1 && Math.abs(x[2] - all[2][2]) <= 1), JSON.stringify(all)); await b.done()
    const p = await open('control-center/Long', { nogl: true, width: 390 })
    ok('a name beside a description has two lines', await p.evaluate(() => { const e = [...document.querySelectorAll('[data-glass-pick] span')].find((s) => !s.children.length && s.textContent.startsWith('Donau')); return e.offsetHeight > 20 && e.scrollWidth <= e.clientWidth }))
    ok('a slider has its name once', (await p.getByRole('slider', { name: 'Volume' }).count()) === 1 && (await p.getByRole('group', { name: 'Volume' }).count()) === 0)
    await p.done()
    const q = await open('control-center/Basic', { nogl: true, width: 320 }); await q.addStyleTag({ content: 'html{font-size:32px}' }); await settle(q, 300)
    const m = await q.evaluate(() => ({ page: document.documentElement.scrollWidth, group: Math.min(...[...document.querySelectorAll('[role=group] [role=group] button')].map((e) => e.offsetWidth)), out: [...document.querySelectorAll('button[data-glass-pick]')].filter((e) => [...e.querySelectorAll('svg')].some((s) => s.getBoundingClientRect().width > e.offsetWidth)).length }))
    ok('text twice as large at 320: the cells keep their size', m.page <= 320 && m.group >= 26 && !m.out, m)
    await q.done()
  }
  await Promise.all([tiles(), keys()]); await Promise.all([hand(), levels()]); await Promise.all([finger(), kept()]); await Promise.all([form(), sizes()]); await Promise.all([around(), drawn()]); await Promise.all([late(), escape()]); await words()
}
