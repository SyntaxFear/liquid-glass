// Card Stack: the hand, the keys, the buttons, and a list that changes under them.
module.exports = async ({ open, ok, settle }) => {
  const PILE = '[data-glass-skip].isolate'
  const at = (p, n = 0) => p.evaluate(([s, n]) => { const pile = document.querySelectorAll(s)[n]; const top = [...pile.children].find((e) => !e.inert); return top?.querySelector('h3')?.textContent ?? null }, [PILE, n])
  const cards = (p) => p.evaluate((s) => [...document.querySelector(s).children].map((e) => ({ name: e.querySelector('h3')?.textContent ?? e.textContent.slice(0, 10), inert: e.inert, x: parseFloat(e.style.translate), y: parseFloat(e.style.translate.split(' ')[1] ?? 0), s: +e.style.scale, o: +e.style.opacity, z: +e.style.zIndex })), PILE)
  const told = (p) => p.evaluate(() => JSON.stringify(window.told))
  const next = (p) => p.getByRole('button', { name: 'Next card' }), back = (p) => p.getByRole('button', { name: 'Previous card' })
  const middle = async (p, n = 0) => { const b = await p.locator(PILE).nth(n).boundingBox(); return [b.x + b.width / 2, b.y + 45] }
  const drag = async (p, dx, { dy = 0, ms = 160, up = true, n = 0 } = {}) => { const [x, y] = await middle(p, n); await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(x + (dx * i) / 8, y + (dy * i) / 8); if (ms) await settle(p, ms / 8) } if (up) await p.mouse.up() }

  const p = await open('card-stack/Driven', { nogl: true })
  let c = await cards(p)
  ok('three of five are there, each 10 px lower and 5% smaller', c.length === 3 && c.every((x, i) => x.y === i * 10 && Math.abs(x.s - (1 - i * 0.05)) < 1e-6 && x.inert === i > 0), JSON.stringify(c))
  await drag(p, 180); await settle(p, 900); ok('dragged to the right: the next one', (await at(p)) === 'Card 2' && (await told(p)) === '[1]', `${await at(p)} ${await told(p)}`)
  c = await cards(p); ok('the one that went is out of the page', !c.some((x) => x.name === 'Card 1') && c.length === 3, JSON.stringify(c))
  await drag(p, -180); await settle(p, 900); ok('and to the left', (await at(p)) === 'Card 3', await at(p))
  await drag(p, 90, { ms: 900 }); await settle(p, 900); c = await cards(p); ok('a little way and slowly: it comes back', (await at(p)) === 'Card 3' && c[0].x === 0 && (await told(p)) === '[1,2]', JSON.stringify(c))
  await drag(p, 90, { ms: 0 }); await settle(p, 900); ok('a flick is enough', (await at(p)) === 'Card 4', await at(p))
  await drag(p, 10, { dy: 120 }); await settle(p, 300); ok('up or down is no drag', (await at(p)) === 'Card 4' && (await cards(p))[0].x === 0)
  await drag(p, 120, { up: false }); const pulled = await cards(p); await p.keyboard.press('Escape'); await settle(p, 900); await p.mouse.up(); await settle(p, 100)
  ok('the ones behind rise as it goes', pulled[0].x > 80 && pulled[1].y < 8 && pulled[1].s > 0.96, JSON.stringify(pulled)); ok('Escape in the middle: it goes back', (await at(p)) === 'Card 4' && (await cards(p))[0].x === 0)
  // Presses on what is in a card.
  await p.getByRole('button', { name: 'Open Card 4' }).click(); ok('a press on a button in a card is one', (await p.evaluate(() => window.pressed.join())) === 'Card 4')
  const b = await p.getByRole('button', { name: 'Open Card 4' }).boundingBox(); await p.mouse.move(b.x + 9, b.y + 9); await p.mouse.down(); for (let i = 1; i < 6; i++) await p.mouse.move(b.x + 9 + i * 8, b.y + 9); await settle(p, 150); await p.mouse.move(b.x + 12, b.y + 9, { steps: 4 }); await settle(p, 120); await p.mouse.up(); await settle(p, 500)
  ok('a drag that began and ended on it is none', (await p.evaluate(() => window.pressed.join())) === 'Card 4' && (await at(p)) === 'Card 4', await p.evaluate(() => window.pressed.join()))
  // The end.
  await next(p).click(); await settle(p, 700); ok('at the end the button is off, and keeps the focus', (await at(p)) === 'Card 5' && (await next(p).getAttribute('aria-disabled')) === 'true' && (await p.evaluate(() => document.activeElement.getAttribute('aria-label'))) === 'Next card')
  const n = await told(p); await next(p).click({ force: true }); await drag(p, 200, { up: false }); c = await cards(p); await p.mouse.up(); await settle(p, 800); ok('past the end: it gives a little, and nothing is told', c[0].x > 5 && c[0].x <= 24 && (await told(p)) === n && (await cards(p))[0].x === 0, JSON.stringify(c))
  ok('one card on the pile at the end', (await cards(p)).length === 1)
  // Keys.
  const keys = async (l) => { const o = []; for (const k of l) { await p.keyboard.press(k); await settle(p, 40); o.push((await at(p)).slice(5)) } return o.join('') }
  await next(p).focus(); let k = await keys(['ArrowLeft', 'ArrowLeft', 'Home', 'ArrowLeft', 'ArrowRight', 'End', 'ArrowRight', 'Home', 'a']); ok('the arrow keys, Home and End', k === '431125511', k)
  await settle(p, 1000); c = await cards(p); ok('after all that the pile lies as it should', c.length === 3 && c.every((x, i) => Math.abs(x.y - i * 10) < 0.1 && Math.abs(x.x) < 0.1 && x.o === 1), JSON.stringify(c))
  await p.getByRole('button', { name: 'Open Card 1' }).focus(); await p.keyboard.press('ArrowRight'); await settle(p, 60); ok('the focus goes along to the card that comes', await p.evaluate((s) => { const a = document.activeElement; return a.parentElement === document.querySelector(s) && !a.inert && /Card 2/.test(a.textContent) }, PILE))
  ok('what is said', /^2 of 5$/.test(await p.evaluate(() => document.querySelector('[aria-live]').textContent)))
  // Quick use.
  await p.evaluate(() => (window.told = [])); await p.keyboard.press('Home'); await settle(p, 900); for (let i = 0; i < 3; i++) await next(p).click(); await back(p).click(); await settle(p, 40); const mid = await cards(p); await settle(p, 1200); c = await cards(p)
  ok('three on and one back in a breath', (await at(p)) === 'Card 3' && c.length === 3 && c.every((x, i) => Math.abs(x.x) < 0.1 && Math.abs(x.y - i * 10) < 0.1), JSON.stringify([mid.length, c]))
  // The list changes.
  const put = async (l) => { await p.evaluate((l) => window.put(l), l); await settle(p, 60) }
  await put(['New', 'Card 1', 'Card 2', 'Card 3', 'Card 4']); const t = await told(p); ok('one more before it: the same card stays, and nothing is told', (await at(p)) === 'Card 3' && /4 of 5/.test(await p.evaluate(() => document.querySelector('[aria-live]').textContent)) && t === (await told(p)), await at(p))
  await put(['New', 'Card 1', 'Card 2', 'Card 4']); c = await cards(p); ok('taken away: the next one comes up from where it was', (await at(p)) === 'Card 4' && c.find((x) => !x.inert).y > 1, JSON.stringify(c)); await settle(p, 800); ok('and lies on top', (await cards(p))[0].y === 0)
  await put(['New']); ok('one card: no buttons', (await at(p)) === 'New' && (await next(p).count()) === 0); await drag(p, 200); await settle(p, 700); ok('one card alone stays', (await at(p)) === 'New')
  await put([]); ok('none', /Nothing here/.test(await p.evaluate(() => document.body.innerText)))
  await put(['A', 'B']); ok('and some again', (await at(p)) === 'A')
  await drag(p, 120, { up: false }); await put(['B']); await p.mouse.up(); await settle(p, 700); ok('taken away while it is held: no error, the other lies there', (await at(p)) === 'B' && (await cards(p))[0].x === 0, JSON.stringify(await cards(p)))
  for (const v of [99, -4, 1.4, NaN]) { await p.evaluate((v) => window.use({ value: v }), v); await put(['A', 'B', 'C']); ok(`value ${v} is a card that is there`, /^[ABC]$/.test(await at(p)), await at(p)) }
  ok('id, data, style and class arrive', await p.evaluate(() => { const m = document.querySelector('#mine'); return 'mine' in m.dataset && m.style.marginTop === '7px' && m.offsetWidth === 288 && m.getAttribute('aria-label') === 'Tips' }))
  await p.done()

  // It goes round, with two, three and five.
  for (const n of [2, 3, 5]) {
    const l = await open('card-stack/Driven', { nogl: true }); await l.evaluate((n) => { window.use({ loop: true }); window.put(Array.from({ length: n }, (_, i) => `Card ${i + 1}`)) }, n); await settle(l, 100)
    const seen = []; for (let i = 0; i < n + 1; i++) { await next(l).click(); await settle(l, 700); seen.push((await at(l)).slice(5)) } await back(l).click(); await settle(l, 900); const e = await cards(l)
    ok(`round with ${n}`, seen.join('') === Array.from({ length: n + 1 }, (_, i) => ((i + 1) % n) + 1).join('') && (await at(l)) === 'Card 1' && e.length === Math.min(3, n) && e.every((x, i) => x.o === 1 && Math.abs(x.y - i * 10) < 0.1 && Math.abs(x.x) < 0.1), seen.join('') + JSON.stringify(e)); await l.done()
  }
  // Yours to keep.
  const y = await open('card-stack/Kept', { nogl: true })
  await drag(y, 200); await settle(y, 1500); ok('a parent that refuses: the card comes back', (await at(y, 0)) === 'Card 2' && Math.abs((await cards(y))[0].x) < 0.1)
  await drag(y, 200, { n: 1 }); await settle(y, 1000); ok('one that is late: it goes', (await at(y, 1)) === 'Card 3'); await y.done()
  // Quicker than the parent answers: each step is one card, and one after a refusal starts from the card that is seen.
  for (const [how, times] of [['keys', 5], ['clicks', 4]]) {
    const q = await open('card-stack/Slow', { nogl: true }); if (how === 'keys') await next(q).focus()
    for (let i = 0; i < times; i++) how === 'keys' ? await q.keyboard.press('ArrowRight') : await next(q).evaluate((b) => b.click())
    await settle(q, 1200); ok(`80 ms late, ${times} quick ${how}: ${times} cards on`, (await at(q)) === `Card ${times + 1}` && (await told(q)) === JSON.stringify(Array.from({ length: times }, (_, i) => i + 1)), `${await at(q)} ${await told(q)}`)
    await back(q).evaluate((b) => (b.click(), b.click())); await settle(q, 900); ok(`and two back`, (await at(q)) === `Card ${times - 1}`, await at(q))
    await q.evaluate(() => ((window.told = []), (window.deaf = true))); await next(q).click(); await settle(q, 700); await next(q).click(); await settle(q, 500); ok('refused, then asked again: the same card both times', (await told(q)) === JSON.stringify([times - 1, times - 1]), await told(q)); await q.done()
  }
  // Let go of, a card goes on from where the hand left it, however long the answer takes.
  { const q = await open('card-stack/Slow', { nogl: true }); await drag(q, 150, { ms: 400, up: false }); await settle(q, 150)
    await q.evaluate((s) => { window.xs = []; const el = document.querySelector(s).firstElementChild; const t0 = performance.now(); (function f() { if (el.isConnected && performance.now() - t0 < 500) { window.xs.push(parseFloat(el.style.translate)); requestAnimationFrame(f) } })() }, PILE); await q.mouse.up(); await settle(q, 900)
    const xs = await q.evaluate(() => window.xs), most = Math.max(...xs), on = xs.slice(0, xs.indexOf(most)); ok('80 ms late: a card let go of never turns back', most > 250 && on.every((x, i) => !i || x >= on[i - 1] - 0.5) && (await at(q)) === 'Card 2', JSON.stringify(xs.slice(0, 12))); await q.done() }
  // The card with the focus is taken out: the focus goes to the next one, and from the last to the whole.
  { const q = await open('card-stack/Answered', { nogl: true }); const has = () => q.evaluate(() => { const a = document.activeElement; return a === document.body ? 'nowhere' : (a.querySelector('h3')?.textContent ?? a.textContent).slice(0, 12) })
    const seen = []; for (let i = 0; i < 3; i++) { await q.getByRole('button', { name: 'Accept' }).focus(); await q.keyboard.press('Enter'); await settle(q, 500); seen.push(await has()) }
    ok('answered by the keyboard: the focus goes on to the next card, and from the last to the whole', seen.join() === 'B,C,All answered', seen.join()); await q.evaluate(() => window.again()); await settle(q, 300); ok('and when cards come again it goes to the one on top', (await has()) === (await at(q)), (await has()) + (await at(q))); await q.done() }
  // A dialog and a popover opened out of a card lie in it in the page, and over it: the pile behind stands still.
  for (const [opens, role] of [['Ask', 'dialog'], ['More', 'dialog']]) { const q = await open('card-stack/Opens', { nogl: true, height: 500 }); ok('a ref of yours has the whole of it', await q.evaluate(() => window.mine?.getAttribute('aria-label') === 'Opens' && !!window.mine.querySelector('button')))
    await q.locator('[role=listbox]:visible').first().focus(); await q.keyboard.press('ArrowRight'); await settle(q, 400); ok('a wheel or a list in it has the arrow keys for itself', (await at(q)) === 'Card 1', await at(q))
    await q.getByRole('button', { name: opens }).click(); await settle(q, 700); const text = q.locator('[data-text]:visible').first(), b = await text.boundingBox()
    await q.keyboard.press('ArrowRight'); await settle(q, 300); const keyed = await at(q); await q.mouse.move(b.x + 8, b.y + 10); await q.mouse.down(); for (let i = 1; i <= 8; i++) { await q.mouse.move(b.x + 8 + i * 20, b.y + 10); await settle(q, 20) } const x = (await cards(q))[0].x; await q.mouse.up(); await settle(q, 1300)
    ok(`${opens}: an arrow key and a drag in it are its own`, keyed === 'Card 1' && x === 0 && (await at(q)) === 'Card 1' && (await text.isVisible()) && (await q.evaluate(() => getSelection().toString().length)) > 5, `${keyed} ${x} ${await at(q)}`); await q.done() }
  // Moved in the page without a new size: no room is left behind that makes the page wider, and there is some again for the next flight.
  { const q = await open('card-stack/Moved', { nogl: true, width: 900 }); await next(q).click(); await settle(q, 1200); await q.evaluate(() => window.side(420)); await settle(q, 200); const wide = () => q.evaluate(() => document.documentElement.scrollWidth); ok('moved beside something: the page is no wider', (await wide()) <= 900, String(await wide()))
    await drag(q, 200, { up: false }); const b = await q.locator('[data-beside]').boundingBox(), over = await q.evaluate(([x, y, s]) => !!document.elementFromPoint(x, y)?.closest(s), [b.x + 20, b.y + 40, PILE]); ok('a card in the hand goes over what stands beside, and the page is no wider', over && (await wide()) <= 900, `${over} ${await wide()}`); await q.mouse.up(); await settle(q, 1200)
    ok('at rest there is no room', await q.evaluate((s) => getComputedStyle(document.querySelector(s).parentElement).paddingRight === '0px', PILE)); await q.done() }
  { const q = await open('card-stack/Slides', { nogl: true, width: 500 }); await q.evaluate(() => (document.querySelector('[data-view]').scrollLeft = 400)); await settle(q, 300); const b = await q.locator('[data-view]').boundingBox(), pile = await q.locator(PILE).nth(1).boundingBox(); await drag(q, 100, { up: false, n: 1 })
    const room = await q.evaluate((s) => { const r = document.querySelectorAll(s)[1].parentElement.getBoundingClientRect(); return [r.left, r.right] }, PILE); ok('in the second slide a card is drawn as far as the edge of the slide', Math.abs(room[0] - b.x) < 2 && Math.abs(room[1] - b.x - b.width) < 2, JSON.stringify([room, b, pile])); await q.mouse.up(); await q.done() }
  // The button with the focus goes, with all cards but one or none.
  for (const left of [1, 0]) { const q = await open('card-stack/Driven', { nogl: true }); await next(q).focus(); await q.evaluate((n) => window.put(['Card 1'].slice(0, n)), left); await settle(q, 500); const on = await q.evaluate(() => (document.activeElement === document.body ? 'nowhere' : document.activeElement.textContent.slice(0, 12))); ok(`${left} left: the focus of the button goes to the ${left ? 'card' : 'whole'}`, on.startsWith(left ? 'Card 1' : 'Nothing here'), on); await q.done() }
  // Taken out, a card fades and is gone, also under reduced motion.
  for (const reduced of [false, true]) { const q = await open('card-stack/Driven', { nogl: true, reduced }); await q.evaluate((s) => { window.fades = []; const el = document.querySelector(s).firstElementChild; window.put(['Card 2', 'Card 3']); (function f() { if (el.isConnected) { window.fades.push([+getComputedStyle(el).opacity, el.inert]); requestAnimationFrame(f) } else window.gone = true })() }, PILE); await settle(q, 800)
    const [f, gone] = await q.evaluate(() => [window.fades, window.gone]); ok(`${reduced ? 'reduced motion: ' : ''}taken out, a card fades where it was`, gone && f.some(([o, i]) => o > 0.05 && o < 0.95 && i) && (await cards(q)).length === 2 && (await at(q)) === 'Card 2', JSON.stringify(f.slice(0, 6))); await q.done() }
  // Two that go round: the other card is as near both ways, and goes the way it was asked for.
  { const q = await open('card-stack/Driven', { nogl: true }); await q.evaluate(() => { window.use({ loop: true }); window.put(['Card 1', 'Card 2']) }); await settle(q, 100)
    const side = async (b) => { await b.click(); await settle(q, 90); const x = (await cards(q)).map(({ name, x, inert }) => ({ name, x, inert })); await settle(q, 900); return x }
    const on = await side(next(q)), off = await side(back(q)); ok('two that go round: Next sends the top one away, Previous brings the other in', on.find((x) => x.name === 'Card 1').inert && on.find((x) => x.name === 'Card 1').x < -5 && off.find((x) => x.name === 'Card 1').x < -5 && !off.find((x) => x.name === 'Card 1').inert && Math.abs(off.find((x) => x.name === 'Card 2').x) < 0.1 && (await at(q)) === 'Card 1', JSON.stringify([on, off])); await q.done() }

  // A finger: sideways it drags, up and down the page scrolls. On a phone nothing makes the page wider.
  for (const dir of ['ltr', 'rtl']) {
    const f = await open('card-stack/Driven', { nogl: true, width: 390, height: 500, touch: true, dir }), cdp = await f.context().newCDPSession(f), [x, y0] = await middle(f)
    const touch = (type, dx = 0, dy = 0) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: x + dx, y: y0 + dy }] })
    await touch('touchStart'); let wide = 0; for (let i = 1; i <= 8; i++) { await touch('touchMove', i * 18, 1); await settle(f, 16); wide = Math.max(wide, await f.evaluate(() => document.documentElement.scrollWidth)) } await touch('touchEnd'); for (let i = 0; i < 8; i++) { await settle(f, 50); wide = Math.max(wide, await f.evaluate(() => document.documentElement.scrollWidth)) }
    ok(`${dir}: a finger flicks it`, (await at(f)) === 'Card 2', await at(f)); ok(`${dir}: the page is no wider for it`, wide <= 390, String(wide))
    await f.evaluate(() => (document.body.style.minHeight = '2000px')); await touch('touchStart'); for (let i = 1; i <= 8; i++) { await touch('touchMove', 1, -i * 14); await settle(f, 16) } await touch('touchEnd'); await settle(f, 300); ok(`${dir}: up and down the page scrolls`, (await f.evaluate(() => scrollY)) > 40 && (await at(f)) === 'Card 2')
    await next(f).focus(); await f.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'); await settle(f, 60); ok(`${dir}: the arrow that goes on`, (await at(f)) === 'Card 3', await at(f)); await f.done()
  }
  // In a dialog: a drag stays in it, Escape gives up the drag first.
  const d = await open('card-stack/Basic', { nogl: true, in: 'Dialog', wait: 1400 }); await drag(d, 60, { up: false, ms: 300 }); await d.keyboard.press('Escape'); await settle(d, 500); ok('Escape in a dialog, with a card in the hand: the dialog stays', (await d.locator('[role=dialog]').count()) === 1 && (await at(d)) === 'Card 1'); await d.mouse.up(); await drag(d, 260); await settle(d, 250); ok('a card that leaves makes the dialog no wider', await d.evaluate(() => [...document.querySelectorAll('[role=dialog], [role=dialog] *')].every((e) => !/auto|scroll/.test(getComputedStyle(e).overflowX) || e.scrollWidth <= e.clientWidth + 1))); await d.keyboard.press('Escape'); await settle(d, 600); ok('and Escape then closes it', (await d.locator('[role=dialog]:visible').count()) === 0); await d.done()
  // In a form.
  const m = await open('card-stack/InForm', { nogl: true }); await m.locator('input[name=first]').focus(); await m.keyboard.press('ArrowRight'); await m.keyboard.press('End'); await settle(m, 60); ok('the arrows of a field are its own', (await m.evaluate(() => document.querySelector('[aria-live]').textContent)) === '1 of 2')
  const i = await m.locator('input[name=first]').boundingBox(); await m.mouse.move(i.x + 5, i.y + 8); await m.mouse.down(); await m.mouse.move(i.x + 120, i.y + 8, { steps: 6 }); await m.mouse.up(); ok('text in a field is marked, and not dragged', (await m.evaluate(() => { const e = document.querySelector('input'); return e.selectionEnd - e.selectionStart })) > 2 && (await m.evaluate(() => document.querySelector('[aria-live]').textContent)) === '1 of 2')
  await next(m).click(); ok('its buttons send no form', !(await m.evaluate(() => window.submitted))); await m.done()
  // Without the buttons the pile is the stop for Tab.
  const q = await open('card-stack/Bare', { nogl: true }); await q.keyboard.press('Tab'); await q.keyboard.press('ArrowRight'); await settle(q, 900); ok('bare, no buttons: Tab and the arrows', await q.evaluate((s) => document.activeElement === document.querySelector(s) && /1f6b3f/.test([...document.querySelector(s).children].find((e) => !e.inert).innerHTML) && document.querySelector('[aria-live]').textContent === '2 of 3', PILE)); await q.done()
  // Reduced motion: nothing travels.
  const r = await open('card-stack/Driven', { nogl: true, reduced: true }); await r.evaluate((s) => { window.xs = []; const t0 = performance.now(); (function f() { for (const e of document.querySelector(s).children) window.xs.push(Math.abs(parseFloat(e.style.translate))); if (performance.now() - t0 < 900) requestAnimationFrame(f) })() }, PILE); await next(r).click(); await settle(r, 80); const fades = await cards(r); await settle(r, 250); await back(r).click(); await settle(r, 700)
  ok('reduced motion: it fades and does not move', (await r.evaluate(() => Math.max(...window.xs))) === 0 && fades.some((x) => x.o > 0 && x.o < 1) && (await at(r)) === 'Card 1' && (await cards(r))[0].o === 1, JSON.stringify(fades)); await r.done()
  // With glass: it goes on the engine's frames, and is caught on its way.
  const g = await open('card-stack/Driven', { wait: 1800 }); await next(g).click(); await settle(g, 120); const way = await cards(g); await settle(g, 1500); ok('with glass it travels, and lands', way.some((x) => x.x < -5) && (await cards(g)).length === 3 && (await at(g)) === 'Card 2', JSON.stringify(way)); await g.done()
  const z = await open('card-stack/Many', { nogl: true }); await back(z).click(); await settle(z, 900); ok('a thousand: three in the page, and back from the first is the last', (await cards(z)).length === 3 && (await at(z)) === 'Card 1000'); await z.done()
  // The room beside the pile is given back only when nothing is out there any more, not a frame before.
  const w = await open('card-stack/Basic', { in: 'Panel', width: 500, nogl: true })
  await w.evaluate(() => { window.wide = []; new MutationObserver((all) => { if (all.some((m) => !m.target.hasAttribute('data-roomy'))) window.wide.push(document.documentElement.scrollWidth) }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-roomy'] }) })
  await drag(w, 250, { ms: 200 }); await settle(w, 1200); await next(w).click(); await settle(w, 1500); await back(w).click(); await settle(w, 1800)
  { const wide = await w.evaluate(() => window.wide); ok('the room is given back when all have landed', wide.length >= 2 && wide.every((x) => x <= 500), wide) } await w.done()
  // On a light panel, on narrow pages, with glass and (faster to draw here) without: whatever moves, the page gets no wider and the words stay dark.
  for (const width of [500, 320]) {
    const p = await open('card-stack/Basic', { in: 'Panel', width, nogl: width === 320, wait: 1500 })
    await p.evaluate(() => { window.wide = 0; (function f() { window.wide = Math.max(window.wide, document.documentElement.scrollWidth); requestAnimationFrame(f) })() })
    await drag(p, width / 2, { ms: 200 }); await settle(p, 500); await drag(p, -width / 2, { ms: 200 }); await settle(p, 500); await back(p).click(); await settle(p, 700)
    ok(`${width} px, on a panel: the page gets no wider`, (await p.evaluate(() => window.wide)) <= width && (await at(p)) === 'Card 2', `${await p.evaluate(() => window.wide)} ${await at(p)}`)
    ok(`${width} px, on a panel: dark words`, await p.evaluate((s) => { const h = [...document.querySelector(s).children].find((e) => !e.inert).querySelector('h3'), c = document.createElement('canvas').getContext('2d'); c.fillStyle = getComputedStyle(h).color; c.fillRect(0, 0, 1, 1); return Math.max(...c.getImageData(0, 0, 1, 1).data.slice(0, 3)) < 60 }, PILE)); await p.done()
  }
  // The click that ends a drag is taken away; the next one, of a key, never is.
  const e = await open('card-stack/Driven', { nogl: true }); await drag(e, 60, { up: false, ms: 600 }); await e.keyboard.press('Escape'); await settle(e, 500); await e.evaluate(() => (window.pressed = [])); await e.getByRole('button', { name: /^Open Card/ }).first().focus(); await e.keyboard.press('Enter'); ok('Enter after a drag, before the hand has let go, is a press', (await e.evaluate(() => window.pressed.length)) === 1); await e.mouse.up(); await e.done()
}
