const T = process.env.TR || 'main', J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const cards = (p) => p.evaluate(() => [...document.querySelectorAll('[role=dialog] .overflow-clip')].filter((e) => typeof e.className === 'string' && e.className.includes('inset-y-0') || (typeof e.className === 'string' && e.className.includes('w-full overflow-clip'))).map((e) => { const r = e.getBoundingClientRect(), f = e.closest('[data-glass-story-viewer]').children[1].getBoundingClientRect(); return [+(r.left - f.left).toFixed(2), +(r.width - f.width).toFixed(2), e.inert] }))
  const said = (p) => p.evaluate(() => document.querySelector('[data-glass-story-viewer] > [role=status]')?.textContent ?? 'shut')
  const who = (n) => new RegExp('^' + n)
  // widths
  if (!process.env.ONLY) for (const [s, name] of [['One', 'Ana'], ['Two', 'Ben'], ['Forty', 'P20'], ['Forty', 'P39'], ['Hundred', 'P110']]) for (const [width, dir] of [[320, 'ltr'], [390, 'rtl'], [1600, 'ltr'], [1601, 'rtl']]) {
    const p = await open('st/' + s, { nogl: true, width, height: 800, dir, wait: 400 })
    await p.getByRole('button', { name: who(name + '\\b') }).click(); await settle(p, 700)
    const c = await cards(p), front = c.find((x) => !x[2]); ok(`${s} ${name} ${width} ${dir}: stands right`, front && Math.abs(front[0]) < 0.6 && Math.abs(front[1]) < 0.6, J(c)); await p.done()
  }
  // the list changes while it is open
  const track = async (p, act) => p.evaluate(async (act) => { const f = document.querySelector('[data-glass-story-viewer]').children[1]; const at = () => { const e = [...f.querySelectorAll('.overflow-clip')].find((e) => typeof e.className === 'string' && e.className.includes('inset-y-0') && !e.inert); return e ? Math.round(e.getBoundingClientRect().left - f.getBoundingClientRect().left) : null }; const out = [at()]; eval(act); const t = performance.now(); while (performance.now() - t < 500) { await new Promise(requestAnimationFrame); const a = at(); if (a !== out.at(-1)) out.push(a) } return out }, act)
  for (const [what, act] of [['one more at the end', "window.set((a) => [...a, window.one('New', 4)])"], ['the last goes', 'window.set((a) => a.slice(0, -1))'], ['one more in front', "window.set((a) => [window.one('New', 4), ...a])"], ['the first goes', 'window.set((a) => a.slice(1))'], ['a story more', "window.set((a) => a.map((x) => x.id === 'Ben' ? window.one('Ben', 1, 3) : x))"], ['twenty more', "window.set((a) => [...a, ...Array.from({length: 20}, (_, i) => window.one('N' + i, i))])"]]) {
    const p = await open('st/Four', { nogl: true, width: 390, height: 780, wait: 400 })
    await p.getByRole('button', { name: /^Ana/ }).click(); await settle(p, 600); await p.keyboard.press('PageDown'); await settle(p, 700)
    const o = await track(p, act); ok(`${what}: Ben stays where he is`, Math.max(...o.map((x) => Math.abs(x))) < 2, `${J(o)} ${await said(p)}`); await p.done()
  }
  // swipe, throw, tap
  if (process.env.ONLY !== 'list') for (const dir of ['ltr', 'rtl']) {
    const p = await open('st/Four', { nogl: true, width: 390, height: 780, touch: true, dir, wait: 400 }), cdp = await p.context().newCDPSession(p), s = dir === 'rtl' ? -1 : 1
    const t = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    const swipe = async (by, n, ms) => { await t('touchStart', 195, 400); for (let i = 1; i <= n; i++) { await t('touchMove', 195 + (by * i) / n, 400); await settle(p, ms) } if (ms > 30) await settle(p, 150); await t('touchEnd'); await settle(p, 700) }
    await p.getByRole('button', { name: /^Ana/ }).tap(); await settle(p, 700)
    const say = []; const step = async (n, f) => { await f(); say.push(n + ':' + (await said(p)).replace(/:.*/, '') + ' ' + J((await cards(p)).filter((x) => !x[2]).map((x) => x[0]))) }
    await step('slow third', () => swipe(-160 * s, 8, 40)); await step('slow little', () => swipe(-90 * s, 8, 40)); await step('throw', () => swipe(-70 * s, 5, 12)); await step('back', () => swipe(70 * s, 5, 12))
    await step('tap on', async () => { await p.touchscreen.tap(195 + 100 * s, 400); await settle(p, 400) }); await step('tap back', async () => { await p.touchscreen.tap(195 - 150 * s, 400); await settle(p, 400) })
    await step('End>', async () => { await p.keyboard.press('PageDown'); await settle(p, 60); await p.keyboard.press('PageDown'); await settle(p, 700) }); await step('past the last', () => swipe(-160 * s, 8, 40))
    console.log(T, dir, say.join('\n   ')); await p.done()
  }
}
