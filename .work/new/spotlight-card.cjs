// Spotlight Card: where the light is, on which cards, and that it goes out.
module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify, near = (a, b, by = 1) => Math.abs(a - b) < by
  const at = (p) => p.evaluate(() => [...document.querySelectorAll('[data-spotlight-card]')].map((c) => { const [wash, line] = c.querySelectorAll('[data-spot]'), s = getComputedStyle(wash); return { x: parseFloat(wash.style.getPropertyValue('--glass-spot-x')), y: parseFloat(wash.style.getPropertyValue('--glass-spot-y')), on: +s.opacity, line: +getComputedStyle(line).opacity, mask: s.maskImage !== 'none', reach: wash.style.getPropertyValue('--glass-spot-reach') } }))
  const lit = async (p) => (await at(p)).map((c) => +(c.on > 0.9)).join('')

  let p = await open('spotlight-card/Driven', { nogl: true }), c = await p.locator('#mine').boundingBox()
  const own = await p.evaluate(() => { const e = document.getElementById('mine'); return [e.dataset.mine, e.style.marginTop, e.offsetHeight, window.el === e] }); ok('id, data, style, class and ref arrive', S(own) === S(['', '7px', 224, true]), S(own))
  ok('dark at first', (await at(p))[0].on === 0)
  await p.mouse.move(c.x + 60, c.y + 90); await settle(p, 60); const half = (await at(p))[0].on; await settle(p, 400); let a = (await at(p))[0]; ok('it fades in, at the pointer', half < 0.95 && a.on === 1 && a.line === 1 && near(a.x, 60) && near(a.y, 90) && a.mask && a.reach === '240px', S([half, a]))
  const hit = await p.evaluate(([x, y]) => document.elementFromPoint(x, y).id, [c.x + 200, c.y + 200]); ok('the light is in nobody\'s way', hit === 'mine', hit)
  await p.getByText('A button').click(); await p.getByLabel('Name').click(); await p.keyboard.type('a b'); ok('what is on it works, and handlers of yours', (await p.evaluate(() => window.heard.includes('button') && window.heard.includes('move'))) && (await p.getByLabel('Name').inputValue()) === 'a b')
  await p.evaluate(() => window.use({ className: 'h-56 p-6', style: { marginTop: 9 } })); await settle(p, 100); a = (await at(p))[0]; ok('drawn anew by its parent it stays lit', a.on === 1 && a.x > 0, S(a))
  await p.evaluate(() => window.use({ variant: 'glass' })); await settle(p, 150); await p.mouse.move(c.x + 100, c.y + 100); await settle(p, 500); a = (await at(p))[0]; ok('made of glass in the middle of it: lit at the next move', a.on === 1 && near(a.x, 100), S(a)); await p.evaluate(() => window.use({ reach: 90 })); await settle(p, 50); ok('another reach', (await at(p))[0].reach === '90px')
  await p.mouse.move(c.x - 40, c.y); await settle(p, 500); ok('left: out', (await at(p))[0].on === 0)
  await p.mouse.move(c.x + 60, c.y + 200); await settle(p, 300)
  await p.mouse.wheel(0, 700); await settle(p, 700); ok('scrolled away: out', (await at(p))[0].on === 0); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 200)
  await p.mouse.move(c.x + 60, c.y + 20); await settle(p, 400); await p.mouse.wheel(0, 10); await settle(p, 400); a = (await at(p))[0]; ok('scrolled a little: along by as much', near(a.y, 30), S(a))
  await p.evaluate(() => window.dispatchEvent(new Event('blur'))); await settle(p, 400); ok('the window loses the focus: out', (await at(p))[0].on === 0)
  await p.mouse.move(c.x + 60, c.y + 60); await p.evaluate(() => window.mount(false)); await settle(p, 100); await p.evaluate(() => window.mount(true)); await settle(p, 200); await p.mouse.move(c.x + 61, c.y + 61); await settle(p, 400); ok('taken away while it is lit, and put back', (await at(p))[0].on === 1); await p.done()

  p = await open('spotlight-card/Row', { nogl: true, width: 1100 }); c = await p.locator('#group').boundingBox(); ok('the group: ref and class', await p.evaluate(() => window.box.id === 'group' && getComputedStyle(window.box).display === 'flex'))
  await p.mouse.move(c.x + 100, c.y + 80); await settle(p, 400); ok('in the middle of one: it alone', (await lit(p)) === '100', await lit(p))
  await p.mouse.move(c.x + 190, c.y + 80); await settle(p, 400); let all = await at(p); ok('near its edge: the next one too, from outside', (await lit(p)) === '110' && near(all[1].x, 190 - 212), S(all))
  await p.mouse.move(c.x + 206, c.y + 80); await settle(p, 400); ok('between two: both', (await lit(p)) === '110', await lit(p))
  await p.evaluate(() => window.show(2)); await p.mouse.move(c.x + 380, c.y + 80); await settle(p, 400); await p.evaluate(() => window.show(4)); await settle(p, 100); await p.mouse.move(c.x + 390, c.y + 81); await settle(p, 400); ok('cards that go and come are in it', (await lit(p)) === '0110', await lit(p)); await p.done()

  p = await open('spotlight-card/Scaled', { nogl: true }); c = await p.locator('[data-spotlight-card]').first().boundingBox(); await p.mouse.move(c.x + c.width / 4, c.y + c.height / 2); await settle(p, 400); all = await at(p); ok('at half its size, and NaN and below 0 for a reach', near(all[0].x, 60) && near(all[0].y, 80) && all.every((x) => x.reach === '240px') && all[1].on === 0, S(all)); await p.done()
  p = await open('spotlight-card/Crowd', { nogl: true }); await p.mouse.move(200, 200); await settle(p, 300); const slow = await p.evaluate(async () => { const g = document.querySelector('[data-spotlight-card]').parentElement, t = performance.now(); for (let i = 0; i < 60; i++) { g.children[20].dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: 100 + i * 5, clientY: 100 + i })); g.offsetWidth } return (performance.now() - t) / 60 }); ok('300 cards: a move costs less than 4 ms', slow < 4, slow.toFixed(2) + ' ms'); await p.done()

  p = await open('spotlight-card/Driven', { nogl: true, touch: true, width: 390 }); c = await p.locator('#mine').boundingBox(); const cdp = await p.context().newCDPSession(p), touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await touch('touchStart', c.x + 200, c.y + 180); await settle(p, 400); const down = (await at(p))[0].on; await touch('touchEnd'); await settle(p, 500); ok('a finger: as long as it touches', down === 1 && (await at(p))[0].on === 0, String(down)); await p.done()
  p = await open('spotlight-card/Row', { nogl: true, reduced: true }); c = await p.locator('#group').boundingBox(); await p.mouse.move(c.x + 190, c.y + 80); await settle(p, 500); all = await at(p); ok('reduced motion: the card under it, evenly, and no other', (await lit(p)) === '100' && !all[0].mask, S(all)); await p.done()
  p = await open('spotlight-card/Driven', { nogl: true, forced: true }); await p.mouse.move(500, 150); await settle(p, 300); ok('forced colours: none', await p.evaluate(() => getComputedStyle(document.querySelector('[data-spot]')).display === 'none')); await p.done()
}
