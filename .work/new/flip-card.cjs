// Flip Card: the press, the button, what is on the side that is away, and the way in between.
module.exports = async ({ open, ok, settle }) => {
  const now = (p, n = 0) => p.evaluate((n) => { const c = document.querySelectorAll('[data-flip-card]')[n]; const s = [...c.querySelectorAll(':scope [data-flip-side]')]; const m = /rotateY\(([-\d.]+)rad/.exec(c.style.transform); return { up: s.filter((e) => getComputedStyle(e).visibility === 'visible').map((e) => e.dataset.flipSide).join(), inert: s.filter((e) => e.inert).map((e) => e.dataset.flipSide).join(), a: m ? +m[1] : 0, said: c.querySelector('[aria-pressed]')?.getAttribute('aria-pressed'), active: document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName } }, n)
  const told = (p) => p.evaluate(() => JSON.stringify(window.told)), S = JSON.stringify
  const button = (p) => p.getByRole('button', { name: 'Turn over' })
  /** Every frame for so long: the angle, the sides, and how wide the page and the card are. */
  const film = (p, ms) => p.evaluate((ms) => new Promise((done) => { const c = document.querySelector('[data-flip-card]'), o = [], t = performance.now(); const box = { l: c.offsetLeft, w: c.offsetWidth, h: c.offsetHeight }; const f = () => { const m = /rotateY\(([-\d.]+)rad/.exec(c.style.transform), r = c.getBoundingClientRect(); o.push({ a: m ? +m[1] : 0, up: [...c.querySelectorAll('[data-flip-side]')].find((e) => getComputedStyle(e).visibility === 'visible')?.dataset.flipSide, over: r.width - box.w, high: r.height - box.h, page: document.documentElement.scrollWidth - innerWidth }); performance.now() - t < ms ? requestAnimationFrame(f) : done(o) }; f() }), ms)

  let p = await open('flip-card/Driven', { nogl: true })
  let n = await now(p); ok('the front is up, the back is out of reach', n.up === 'front' && n.inert === 'back' && n.said === 'false' && n.a === 0, S(n))
  const own = await p.evaluate(() => { const e = document.getElementById('mine'); return [e.dataset.mine, e.style.marginTop, e.getAttribute('role'), e.offsetHeight, window.el === e] }); ok('id, data, style, class and ref arrive', S(own) === S(['', '7px', 'group', 224, true]), S(own))
  const box = await p.locator('#mine').boundingBox()
  await p.mouse.click(box.x + 150, box.y + 180); let seen = await film(p, 900); n = await now(p)
  ok('a press on the card turns it', n.up === 'back' && n.inert === 'front' && n.said === 'true' && n.a === 0 && (await told(p)) === '[true]', S(n) + (await told(p)))
  const flip = seen.findIndex((f) => f.up === 'back')
  ok('it goes through its edge, and there the side changes', seen.filter((f) => f.a).length > 8 && Math.abs(seen[flip - 1].a) > 1.05 && Math.abs(seen[flip].a) > 1.05 && Math.sign(seen[flip - 1].a) !== Math.sign(seen[flip].a), S(seen.slice(Math.max(0, flip - 2), flip + 2)))
  ok('it is never larger than its place', seen.every((f) => f.over < 0.6 && f.high < 0.6 && f.page <= 0), S(seen.filter((f) => f.over >= 0.6 || f.high >= 0.6 || f.page > 0).slice(0, 3)))
  // What is on it has its own press.
  await p.evaluate(() => { window.told = []; window.pressed = [] }); await p.getByText('Back link').click(); await p.getByLabel('Name').click(); await p.keyboard.type('a b'); await settle(p, 200)
  n = await now(p); ok('a link and a field on it are not the card', n.up === 'back' && (await told(p)) === '[]' && (await p.getByLabel('Name').inputValue()) === 'a b', S(n))
  await p.evaluate(() => document.getElementById('mine').click()); await settle(p, 900); n = await now(p); ok('turned while the focus is on the side that goes: it stays on the card', n.up === 'front' && n.active === 'Turn over', S(n))
  await p.getByText('Front button').click(); ok('its button is pressed once, and turns nothing', (await p.evaluate(() => window.pressed.filter((x) => x === 'front').length)) === 1 && (await now(p)).up === 'front')
  const r = await p.getByLabel('Range').boundingBox(); await p.mouse.move(r.x + 20, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + 60, r.y + 60, { steps: 5 }); await p.mouse.up(); await settle(p, 100); ok('a slider that is let go over the card turns nothing', (await now(p)).up === 'front' && (await now(p)).a === 0)
  const words = await p.getByText('Front words').boundingBox(); await p.mouse.move(words.x + 2, words.y + 8); await p.mouse.down(); await p.mouse.move(words.x + 70, words.y + 8, { steps: 6 }); await p.mouse.up(); await settle(p, 100); ok('marking words is no press', (await now(p)).a === 0 && (await p.evaluate(() => String(getSelection()).length)) > 3, await p.evaluate(() => String(getSelection()))); await p.evaluate(() => getSelection().removeAllRanges())
  // The keys.
  await p.evaluate(() => (window.told = [])); await button(p).focus(); await p.keyboard.press('Enter'); await settle(p, 800); n = await now(p); ok('Enter on the button, and the focus stays', n.up === 'back' && n.active === 'Turn over', S(n))
  await p.keyboard.press('Space'); await settle(p, 800); ok('and Space', (await now(p)).up === 'front' && (await told(p)) === '[true,false]', await told(p))
  const stops = []; await p.evaluate(() => document.activeElement.blur()); for (let i = 0; i < 4; i++) { await p.keyboard.press('Tab'); stops.push((await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent.trim().slice(0, 20)))) } ok('Tab reaches nothing on the side that is away', !stops.some((s) => /Back|Name/.test(s)) && stops.includes('Range'), stops.join())
  // Turned round in the middle.
  // (Playwright waits for a button that moves to lie still: these are pressed from inside the page.)
  const push = (times = 1) => p.evaluate(async (times) => { for (let i = 0; i < times; i++) { document.querySelector('[data-flip-card] [aria-pressed]').click(); await new Promise((r) => setTimeout(r, 20)) } }, times)
  await push(); await settle(p, 60); const half = await now(p); await push(); seen = await film(p, 800)
  ok('pressed again on its way it turns back from there', Math.abs(half.a) > 0.05 && Math.abs(Math.abs(seen[0].a) - Math.abs(half.a)) < 0.7 && (await now(p)).up === 'front' && (await now(p)).a === 0, S([half, seen.slice(0, 3)]))
  const jumps = seen.slice(1).filter((f, i) => { const d = Math.abs(f.a - seen[i].a); return Math.min(d, Math.PI - d) > 0.75 }); ok('and never jumps', !jumps.length, S(jumps))
  await push(7); await settle(p, 900); n = await now(p); ok('seven presses in a breath', n.up === 'back' && n.said === 'true' && n.a === 0, S(n))
  await p.evaluate(() => window.use({ flipped: false })); await settle(p, 900); ok('turned from the outside, nothing is told', (await now(p)).up === 'front'); await p.evaluate(() => { window.told = []; window.use({ pressable: false }) }); await p.mouse.click(box.x + 150, box.y + 180); await settle(p, 100); ok('without `pressable` only the button turns it', (await told(p)) === '[]'); await p.done()

  p = await open('flip-card/Refusing', { nogl: true }); await button(p).click(); await settle(p, 300); n = await now(p); ok('a parent that refuses', n.up === 'front' && n.said === 'false' && n.a === 0, S(n)); await p.done()
  p = await open('flip-card/Late', { nogl: true }); await button(p).click(); const first = await now(p); await settle(p, 1000); n = await now(p); ok('a parent that is late', first.said === 'false' && n.up === 'back' && n.said === 'true', S([first, n]))
  const quick = (times) => p.evaluate(async (times) => { for (let i = 0; i < times; i++) { document.querySelector('[aria-pressed]').click(); await new Promise((r) => setTimeout(r, 30)) } }, times)
  await quick(2); await settle(p, 1100); const two = (await now(p)).up; await quick(5); await settle(p, 1100); ok('late, and pressed twice, then five times, in a breath', two === 'back' && (await now(p)).up === 'front', two); await p.done()

  p = await open('flip-card/InForm', { nogl: true }); await button(p).first().click(); await settle(p, 800); ok('its button sends nothing', (await p.evaluate(() => window.sent)) === undefined); await button(p).first().click(); await settle(p, 800)
  await p.getByText('Send').click(); await settle(p, 1000); n = await now(p); ok('a field that is missing on the other side: it turns to it', n.up === 'back' && n.active === 'Code' && (await p.evaluate(() => window.sent)) === undefined, S(n))
  await p.keyboard.type('123'); await p.getByText('Send').click(); await settle(p, 200); ok('both sides are sent', S(await p.evaluate(() => window.sent)) === S({ number: '4821', code: '123' }), S(await p.evaluate(() => window.sent)))
  const off = await p.locator('[data-flip-card]').nth(1).boundingBox(); await p.mouse.click(off.x + 100, off.y + 100); await settle(p, 200); ok('in a fieldset that is off it stays', (await now(p, 1)).up === 'front' && (await now(p, 1)).a === 0); await p.done()

  p = await open('flip-card/Bare', { nogl: true }); n = await now(p); ok('the back at first, and no button to be seen', n.up === 'back' && (await p.evaluate(() => document.querySelector('[data-flip-card] button').offsetWidth)) <= 1, S(n))
  await p.keyboard.press('Tab'); const ring = await p.evaluate(() => getComputedStyle(document.querySelector('[data-flip-card]')).outlineStyle); await p.keyboard.press('Enter'); await settle(p, 800); ok('Tab reaches it, the ring is round the card, Enter turns it', ring === 'solid' && (await now(p)).up === 'front', ring); await p.done()

  p = await open('flip-card/Driven', { nogl: true, touch: true, width: 320 }); await p.touchscreen.tap(160, 200); seen = await film(p, 900); ok('a finger, at 320 px', (await now(p)).up === 'back' && seen.every((f) => f.page <= 0), S(await now(p))); await p.done()
  p = await open('flip-card/Driven', { nogl: true, dir: 'rtl' }); await button(p).click(); seen = await film(p, 700); ok('right to left it turns the other way', seen.find((f) => Math.abs(f.a) > 0.05).a < 0 && (await now(p)).up === 'back', S(seen.slice(0, 4))); await p.done()
  p = await open('flip-card/Driven', { nogl: true, reduced: true }); await button(p).click(); seen = await film(p, 400); ok('reduced motion: nothing turns', seen.every((f) => f.a === 0) && (await now(p)).up === 'back'); await p.done()
  p = await open('flip-card/Driven', { nogl: true, in: 'Dialog' }); await p.locator('#mine').click({ position: { x: 150, y: 190 } }); await settle(p, 100); await p.keyboard.press('Escape'); await settle(p, 700); ok('in a dialog, left in the middle of a turn', !(await p.locator('#mine').count())); await p.done()

  // With glass: one pane, which takes no picture of the page for a turn.
  p = await open('flip-card/Driven', { wait: 2500 }); ok('one pane of glass', (await p.evaluate(() => document.querySelectorAll('[data-flip-card] canvas').length)) === 1)
  await p.locator('#mine').click({ position: { x: 150, y: 190 } }); await settle(p, 1800); n = await now(p); ok('it turns with glass', n.up === 'back' && n.a === 0, S(n)); await p.done()
}
