const S = __dirname + '/pic/'
module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log(n, JSON.stringify(v))
  const T = {
    async gauge() {
      const p = await open('g3/All', { width: 1280, height: 1000, wait: 3000 })
      for (const g of await p.evaluate(() => [...document.querySelectorAll('[role=meter]')].map((e) => [e.getAttribute('aria-label') ?? document.getElementById(e.getAttribute('aria-labelledby'))?.textContent, e.getAttribute('aria-valuenow'), e.getAttribute('aria-valuemin'), e.getAttribute('aria-valuemax'), e.getAttribute('aria-valuetext'), e.id, e.innerText.replace(/\s+/g, ' ').slice(0, 60)]))) say('', g)
      await p.screenshot({ path: S + 'a1.png' }); await p.done()
      const q = await open('g3/All', { width: 390, height: 1900, theme: 'dark', wait: 3500 }); await q.screenshot({ path: S + 'a2.png' }); say('w', await q.evaluate(() => document.documentElement.scrollWidth)); await q.done()
      const r = await open('g3/G1', { width: 400, height: 300 }); let i = 0
      for (const x of [{ value: 10 }, { value: 70 }, { value: 95, target: 50 }, { value: 95, tube: false, size: 'lg' }, { value: null }, { value: 5, min: 0, max: 10, zones: undefined, color: 'hotpink', showRange: true }, { value: 5, size: 'sm', color: 'rgb(0 128 0)', label: undefined, 'aria-label': 'X' }]) { await r.evaluate((x) => set(x), x); await settle(r, 1200); await r.screenshot({ path: S + `g${i++}.png` }); say(JSON.stringify(x), await r.evaluate(() => { const e = document.querySelector('#g'); return [e.getAttribute('aria-valuetext'), window.R.current?.id, e.dataset.x, e.getBoundingClientRect().width] })) }
      await r.done()
    },
    async clock() {
      const read = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-host],[role=group],body *')].filter((e) => e.matches('div') && /flex-col items-center gap-2/.test(e.className)).map((e) => [e.id, e.role, e.getAttribute('aria-label'), e.querySelector('time')?.textContent ?? e.querySelector('.sr-only')?.textContent, [...e.querySelectorAll('[data-clock-hand]')].map((h) => h.style.rotate).join(), Math.round(e.getBoundingClientRect().width), Math.round(e.firstElementChild.getBoundingClientRect().width)]))
      const p = await open('g3/Clocks', { width: 1280, height: 620, wait: 2500 }); for (const x of await read(p)) say('', x); await p.screenshot({ path: S + 'c1.png' }); await p.done()
      const q = await open('g3/Clocks', { width: 390, height: 1300, theme: 'dark', wait: 2500 }); await q.screenshot({ path: S + 'c2.png' }); say('w', await q.evaluate(() => document.documentElement.scrollWidth)); await q.done()
      const r = await open('g3/C1', { nogl: true })
      for (const x of [{}, { seconds: true }, { at: '2026-10-16T09:01Z' }, { at: '2026-10-16T21:30:59Z', seconds: true }, { at: '2026-10-16T21:31:00Z', seconds: true }, { timeZone: 'Asia/Kolkata' }, { at: null }, { at: undefined, timeZone: undefined }, { at: 'x' }, { size: 'sm', label: 0 }, { size: 'md', label: 'A', locale: 'fr' }]) { await r.evaluate((x) => { set('timeZone' in x && x.timeZone === undefined ? { ...x, at: undefined } : x) }, x); await settle(r, 500); say(JSON.stringify(x), await read(r)) }
      say('undef', await r.evaluate(() => { set({ at: undefined, timeZone: undefined, seconds: true }); return 0 })); await settle(r, 500); const a = await read(r); await settle(r, 2100); say('ticks', [a, await read(r)]); await r.done()
    },
  }
  for (const k of (process.env.ONLY ?? Object.keys(T).join()).split(',')) await T[k]()
}
