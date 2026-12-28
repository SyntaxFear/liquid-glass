// Confetti: when it is thrown, out of what, that no press lands on it, and that nothing is left of it.
module.exports = async ({ open, ok, settle }) => {
  const say = JSON.stringify
  /** Every frame as it is drawn: how many pieces, where, in which colours. */
  const watch = (p) => p.evaluate(() => {
    const P = CanvasRenderingContext2D.prototype, W = (window.W = { now: [], frames: [], colours: new Set(), rafs: 0 }), { clearRect, transform, fill } = P, raf = window.requestAnimationFrame
    P.clearRect = function (...a) { if (this.canvas.dataset.glassConfetti === undefined) return clearRect.apply(this, a); W.now = []; W.frames.push(W.now); return clearRect.apply(this, a) }
    P.transform = function (...a) { if (this.canvas.dataset.glassConfetti !== undefined) W.now.push([Math.round(a[4]), Math.round(a[5])]); return transform.apply(this, a) }
    P.fill = function (...a) { if (this.canvas.dataset.glassConfetti !== undefined && this.fillStyle !== '#ffffff' && this.fillStyle !== '#000000') W.colours.add(this.fillStyle); return fill.apply(this, a) }
    window.requestAnimationFrame = (f) => (W.rafs++, raf(f))
  })
  const read = (p) => p.evaluate(() => ({ many: W.now.length, frames: W.frames.length, most: Math.max(0, ...W.frames.map((f) => f.length)), first: W.frames[0] ?? [], now: W.now, colours: [...W.colours], ended: window.ended, canvases: document.querySelectorAll('canvas[data-glass-confetti]').length, room: [document.documentElement.scrollWidth, document.documentElement.scrollHeight] }))
  const again = (p) => p.evaluate(() => { W.frames = []; W.now = []; W.colours.clear() })
  const use = (p, o) => p.evaluate((o) => window.use(o), o)
  const gone = (p) => p.waitForFunction(() => !document.querySelector('canvas[data-glass-confetti]'), null, { timeout: 12000 })
  const driven = async (o) => { const p = await open('confetti/Driven', { nogl: true, ...o }); await watch(p); return p }
  const spot = (p) => p.evaluate(() => { const r = document.querySelector('#mine button').getBoundingClientRect(); return { l: r.left, r: r.right, y: r.top + r.height / 2 } })
  const parts = [
    async (p, r) => {
      p = await driven(); r = await read(p); const room = r.room; ok('nothing before', r.canvases === 0 && r.frames === 0)
      await use(p, { active: true }); await settle(p, 250); r = await read(p); const s = await spot(p)
      ok('thrown once, 80 pieces', r.many === 80 && r.canvases === 1, say([r.many, r.canvases]))
      ok('out of what is in it', r.first.every(([x, y]) => x >= s.l - 1 && x <= s.r + 1 && Math.abs(y - s.y) < 40), say([s, r.first.slice(0, 5)])); ok('and up', r.now.filter(([, y]) => y < s.y - 30).length > 60); ok('six colours', r.colours.length === 6, say(r.colours)); ok('the page is no larger', say(r.room) === say(room), say(r.room))
      ok('hidden from screen readers, over everything', await p.evaluate(() => { const c = document.querySelector('canvas[data-glass-confetti]'); return c.getAttribute('aria-hidden') === 'true' && c.matches(':popover-open') && c.getBoundingClientRect().width === innerWidth && c.getBoundingClientRect().height === innerHeight }))
      await p.mouse.click((s.l + s.r) / 2, s.y); ok('a press goes through it', await p.evaluate(() => window.pressed === true))
      await use(p, { count: 10, className: 'x' }); await settle(p, 100); r = await read(p); ok('a parent that renders again throws nothing', r.most === 80 && r.ended === 0, say([r.most, r.ended]))
      await gone(p); await settle(p, 100); r = await read(p); ok('it ends: onEnd once, no canvas', r.ended === 1 && r.canvases === 0, say(r.ended))
      const rafs = await p.evaluate(() => W.rafs); await settle(p, 400); ok('and it rests', (await p.evaluate(() => W.rafs)) - rafs < 3)
      await again(p); await use(p, { active: false }); await settle(p, 150); ok('turned off: nothing', (await read(p)).frames === 0); await use(p, { active: true }); await settle(p, 150); r = await read(p); ok('turned on again: once more, ten', r.many === 10, r.many); await p.done()
    },
    async (p, r) => {
      p = await driven()
      const toss = async (from, o, ms = 120) => { await again(p); await p.evaluate(([from, o]) => { window.over = undefined; window.toss(from === 'el' ? document.querySelector('#mine') : from, o).then(() => (window.over = true)) }, [from, o]); await settle(p, ms); return read(p) }
      const over = () => p.evaluate(() => window.over)
      for (const count of [0, -3, NaN]) { r = await toss('el', { count: Number.isNaN(count) ? 'x' : count }); ok(`count ${count}: nothing, and it is over at once`, r.canvases === 0 && (await over()) === true) }
      r = await toss('el', { count: 1e6 }); ok('a million: 300', r.many === 300, r.many); await gone(p); ok('the promise settles', (await over()) === true)
      r = await toss({ x: 100, y: 200 }, { spread: 0, count: 20, colors: ['rgb(1, 2, 3)'] }, 250); ok('a point, one stream, one colour', r.now.every(([x]) => Math.abs(x - 100) < 25) && say(r.colours) === '["#010203"]', say([r.now.slice(0, 5), r.colours])); await gone(p)
      r = await toss({ x: 500, y: 300 }, { spread: 9999, colors: [] }, 250); ok('spread and colours that are none', r.many === 80 && r.colours.length === 6 && r.now.flat().every(Number.isFinite), say(r.colours)); await gone(p)
      r = await toss(null, {}, 60); ok('from both lower corners', r.first.every(([x, y]) => (x < 80 || x > 920) && y > 640) && r.first.some(([x]) => x < 80) && r.first.some(([x]) => x > 920), say(r.first.slice(0, 6))); await settle(p, 700); r = await read(p); ok('high up, into the window', r.now.some(([, y]) => y < 380) && r.now.every(([x]) => x > -60 && x < 1060), say(r.now.map((x) => x[1]).sort((a, b) => a - b).slice(0, 4))); await gone(p)
      await p.evaluate(() => (document.querySelector('#mine').style.display = 'none')); r = await toss('el', {}, 60); ok('out of something that is not to be seen: the corners', r.first.every(([x]) => x < 80 || x > 920)); await gone(p)
      await again(p); await p.evaluate(() => { for (let i = 0; i < 30; i++) window.toss({ x: 500, y: 300 }, { count: 100 }) }); await settle(p, 200); r = await read(p); ok('thirty at once: 900 at most, one canvas', r.most === 900 && r.canvases === 1, say([r.most, r.canvases]))
      await p.setViewportSize({ width: 600, height: 500 }); await settle(p, 200); ok('the window changes: so does the canvas', await p.evaluate(() => { const c = document.querySelector('canvas[data-glass-confetti]'); return c.width === 600 && c.height === 500 })); await gone(p); await p.done()
    },
    async (p, r) => {
      p = await driven({ reduced: true }); await use(p, { active: true }); await settle(p, 400); r = await read(p); const was = say(r.now); ok('reduced motion: fewer', r.many === 32, r.many); await settle(p, 250); r = await read(p); ok('and none of them moves', say(r.now) === was); await gone(p); await settle(p, 60); ok('and it ends', (await read(p)).ended === 1); await p.done()
      // Its owner goes while it is in the air: the paper falls, nobody is told.
      p = await driven(); await p.evaluate(() => { window.use({ active: true, onEnd: () => (window.told = true) }) }); await settle(p, 200); await p.evaluate(() => window.leave()); await settle(p, 100); r = await read(p); ok('its owner goes: it still falls', r.canvases === 1 && r.many > 60, say([r.canvases, r.many])); await gone(p); await settle(p, 100); ok('and nobody is told', await p.evaluate(() => window.told === undefined)); await p.done()
      p = await driven(); await use(p, { active: true }); await settle(p, 150); await p.evaluate(() => document.querySelector('canvas[data-glass-confetti]').remove()); await settle(p, 200); r = await read(p); ok('the canvas is taken out of the page: over, and onEnd', r.ended === 1 && r.canvases === 0, say(r.ended)); await p.evaluate(() => { window.toss({ x: 9, y: 300 }) }); await settle(p, 100); ok('the next one has a new one', (await read(p)).canvases === 1); await p.done()
    },
    async (p, r) => {
      p = await open('confetti/FromStart', { nogl: true, wait: 300 }); ok('true from the start: thrown as it comes', await p.evaluate(() => !!document.querySelector('canvas[data-glass-confetti]'))); await gone(p); await settle(p, 80); ok('with nothing in it, onEnd too', await p.evaluate(() => window.ended === true)); await watch(p); await p.evaluate(() => window.mount(false)); await p.evaluate(() => window.mount(true)); await settle(p, 200); r = await read(p); ok('and once, though StrictMode runs its effects twice', r.many === 40, r.many); await p.done()
      // (GlassButton waits for a promise that its onClick gives back: the demo must not give it one.)
      p = await open('confetti/Demo', { nogl: true }); await watch(p); for (const name of ['Out of here', 'A narrow stream', 'From the corners']) { const b = p.getByRole('button', { name }); await b.click(); await settle(p, 100); r = await b.evaluate((e) => [e.getAttribute('aria-busy'), e.getAttribute('aria-disabled'), getComputedStyle(e).opacity]); ok(`${name}: the button is not kept waiting`, r[0] !== 'true' && r[1] !== 'true' && r[2] === '1', say(r)) }
      await gone(p); await again(p); const twice = p.getByRole('button', { name: 'Out of here' }); await twice.click(); await settle(p, 150); await twice.click(); await settle(p, 100); r = await read(p); ok('pressed again while it flies: 160 pieces, one canvas', r.many === 160 && r.canvases === 1, say([r.many, r.canvases])); await p.done()
      p = await open('confetti/InDialog', { nogl: true }); await watch(p); await p.getByRole('button', { name: 'Open' }).click(); const b = p.getByRole('button', { name: 'Hooray' }); await b.waitFor(); await settle(p, 700); await b.click(); await settle(p, 250); r = await read(p); const box = await b.boundingBox()
      ok('in a dialog: out of its button', r.many === 80 && r.first.every(([x]) => x >= box.x - 2 && x <= box.x + box.width + 2), say([box, r.first.slice(0, 3)]))
      ok('over the dialog', await p.evaluate(({ x, y, width, height }) => { const c = document.querySelector('canvas[data-glass-confetti]'); c.style.setProperty('pointer-events', 'auto', 'important'); const top = document.elementFromPoint(x + width / 2, y + height / 2); c.style.removeProperty('pointer-events'); return top === c }, box)); ok('the dialog stays, and the focus in it', await p.evaluate(() => document.activeElement?.textContent === 'Hooray'))
      await p.keyboard.press('Escape'); await settle(p, 700); ok('Escape closes the dialog alone', await p.evaluate(() => !document.querySelector('[role=dialog]:popover-open, dialog[open]') && document.querySelectorAll('canvas[data-glass-confetti]').length === 1)); await p.done()
    },
  ]
  for (let i = 0; i < parts.length; i += 2) await Promise.all(parts.slice(i, i + 2).map((part) => part()))
}
