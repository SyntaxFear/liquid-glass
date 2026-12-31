const S = __dirname + '/pic/'
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log(n, JSON.stringify(v))
  const log = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })
  const T = {
    async pad() {
      const p = await open('g4/PadsO', { width: 1100, height: 800, nogl: true })
      const read = () => p.evaluate(() => [...'abcdef'].map((i) => { const e = document.getElementById(i), b = e.getBoundingClientRect(); return [i, e.role, Math.round(b.width), Math.round(b.height), ...[...e.querySelectorAll('input[type=range]')].map((x) => [x.getAttribute('aria-label') ?? document.getElementById(x.getAttribute('aria-labelledby'))?.textContent, x.value, x.min, x.max, x.step, x.getAttribute('aria-valuetext'), x.disabled, x.name].join('|'))] }))
      for (const x of await read()) say('', x)
      say('form', await p.evaluate(() => [Object.fromEntries(new FormData(document.querySelector('#fo'))), Object.fromEntries(new FormData(document.querySelector('#other'))), window.R.current.id, window.R.current.dataset.x, window.R.current.title]))
      const one = async (id) => (await read()).find((x) => x[0] === id).slice(4).map((x) => x.split('|').slice(1, 6).join('|'))
      for (const id of ['a', 'b', 'c', 'd']) { const b = await p.locator(`#${id} [data-slot=slider-input]`).first().evaluate((e) => { let q = e; while (q.getBoundingClientRect().height < 60) q = q.parentElement; const r = q.getBoundingClientRect(); return [r.left, r.top, r.width, r.height] }); await p.mouse.move(b[0] + b[2] * 0.8, b[1] + b[3] * 0.3); await p.mouse.down(); await p.mouse.move(b[0] + b[2] * 0.6, b[1] + b[3] * 0.6, { steps: 3 }); await p.mouse.up(); const l = await log(p); say('drag ' + id, [l.length, l.at(-2), l.at(-1), await one(id)]); await settle(p, 500); await p.mouse.dblclick(b[0] + b[2] * 0.6, b[1] + b[3] * 0.6); say('double', [(await log(p)).at(-1), await one(id)]) }
      const keys = async (id, ...k) => { await p.locator(`#${id} input[type=range]`).first().focus(); for (const x of k) { await p.keyboard.press(x) } say(id + ' ' + k, [(await log(p)).slice(-2), await one(id), await p.evaluate(() => document.activeElement.closest('[data-axis]')?.dataset.axis)]) }
      await keys('a', 'ArrowRight'); await keys('a', 'Shift+ArrowUp'); await keys('a', 'PageDown', 'PageDown'); await keys('a', 'End'); await keys('a', 'Home'); await keys('b', 'ArrowLeft', 'ArrowDown'); await keys('d', 'ArrowLeft')
      await p.locator('text=Reset').click(); say('reset', [await one('a'), await one('b'), await log(p)])
      for (const x of [{ value: { x: 20, y: 30 } }, { value: { x: 20, y: 30 }, x: { min: 0, max: 40 }, showValue: false }, { value: undefined, disabled: true }, { x: { min: 5, max: 1 }, y: { step: 0 } }, { className: 'w-40', locale: 'ar-EG' }]) { await p.evaluate((x) => set(x), x); await settle(p, 150); say(JSON.stringify(x), [await one('a'), await p.evaluate(() => { const r = document.querySelector('#a').getBoundingClientRect(); return [r.width, r.height] })]) }
      await p.done()
    },
    async padpic() { for (const [w, h, theme] of [[1100, 640, 'light'], [390, 1500, 'dark']]) { const p = await open('g4/PadsO', { width: w, height: h, theme, wait: 2500 }); await p.screenshot({ path: S + `p${w}.png` }); say('w', await p.evaluate(() => document.documentElement.scrollWidth)); await p.done() } },
    async rad() {
      const p = await open('g4/Rad', { width: 800, height: 700 }); const st = async () => { await settle(p, 900); return p.evaluate(() => { const b = document.querySelector('#m'), c = b.getBoundingClientRect(), m = document.querySelector('[role=menu]'); return [b.getAttribute('aria-label'), b.getAttribute('aria-expanded'), b.disabled, c.width, m && [...m.querySelectorAll('[role=menuitem]')].map((e) => { const r = e.getBoundingClientRect(); return `${e.getAttribute('aria-label')}${e.getAttribute('aria-disabled') ? '!' : ''} ${Math.round(r.left + r.width / 2 - c.left - c.width / 2)},${Math.round(r.top + r.height / 2 - c.top - c.height / 2)} ${Math.round(r.width)}` }), document.activeElement.getAttribute('aria-label')] }) }
      say('refs', await p.evaluate(() => [window.R.current.id, window.R.current.dataset.x, window.R.current.title]))
      await p.locator('#m').click(); say('open', [await st(), await log(p)])
      for (const x of [{ size: 'sm' }, { size: 'md', spread: 'top' }, { spread: 'start' }, { spread: 'bottom', radius: 120 }, { radius: 60 }, {}]) { await p.evaluate((x) => set(x), x); say(JSON.stringify(x), await st()) }
      for (const n of [12, 3, 1, 0, 5]) { await p.evaluate((n) => window.n(n), n); say('n ' + n, [await st(), await log(p)]) }
      await p.keyboard.press('Escape'); say('esc', [await st(), await log(p)])
      await p.locator('#m').focus(); await p.keyboard.press('ArrowDown'); await settle(p, 500); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); say('on the one off', [await st(), await log(p)]); await p.keyboard.press('f'); await p.keyboard.press('Enter'); say('f enter', [await st(), await log(p)])
      const c = await p.locator('#m').boundingBox(); const cx = c.x + c.width / 2, cy = c.y + c.height / 2; await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 40, cy - 12, { steps: 4 }); await settle(p, 500); await p.screenshot({ path: S + 'pull.png' }); await p.mouse.up(); say('pull', [await st(), await log(p)])
      await p.evaluate(() => o(true)); say('controlled open', await st()); await p.locator('#m').click(); say('click', [await st(), await log(p)]); await p.evaluate(() => { window.refuse = 1 }); await p.locator('#m').click(); say('refused', [await st(), await log(p)])
      await p.evaluate(() => { o(true); set({ disabled: true }) }); say('disabled', await st()); await p.done()
    },
    async radpic() { for (const [w, h, theme] of [[1000, 1000, 'light'], [390, 2950, 'dark']]) { const p = await open('g4/Rads', { width: w, height: h, theme, wait: 3000 }); await p.screenshot({ path: S + `r${w}.png` }); say('w', await p.evaluate(() => document.documentElement.scrollWidth)); await p.done() } },
  }
  for (const k of (process.env.ONLY ?? Object.keys(T).join()).split(',')) await T[k]()
}
