const { rest } = require('./rig.cjs')
// The magnified row, changed under a pointer that stands still, against the same made anew under the pointer.
module.exports = async ({ open, ok }) => {
  const read = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-dock-tile]')].map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.width].map((v) => +v.toFixed(0)).join('/') }).join(' ') + ' host ' + [...document.querySelectorAll('[role=toolbar]')].map((e) => { const r = e.getBoundingClientRect(); return `${Math.round(r.x)}/${Math.round(r.width)}` }))
  const steps = { more: () => sn(N.slice(0, 8)), less: () => sn(N.slice(0, 3)), sm: () => set({ size: 'sm' }), rtl: () => { document.documentElement.dir = 'rtl' }, off: () => set({ magnify: false }), turned: () => sn(N.slice(0, 5).reverse()), dark: () => { document.documentElement.dataset.theme = 'dark' } }
  let n = 0
  const one = async ([name, f]) => { const p = await open('six/D', { width: 640, height: 300, timeout: 40000 }); await p.mouse.move(300, 192); await p.waitForTimeout(1800); await p.evaluate(`(${f})()`).catch(async () => {}); await p.waitForTimeout(1800); const a = await read(p); await p.screenshot({ path: `${__dirname}/pic/k-${name}-L.png` })
    await p.mouse.move(300, 20); await p.waitForTimeout(1800); const flat = await read(p); await p.mouse.move(301, 192); await p.mouse.move(300, 192); await p.waitForTimeout(1800); const b = await read(p); await p.screenshot({ path: `${__dirname}/pic/k-${name}-F.png` }); const d = Math.max(...a.match(/\d+/g).map((v, i) => Math.abs(v - (b.match(/\d+/g)[i] ?? 0)))); ok(`${name}: live = anew`, d <= 2, d <= 2 ? '' : `\n  ${a}\n  ${b}\n  flat ${flat}`); await p.done() }
  const L = Object.entries(steps).filter(([k]) => !process.env.K || process.env.K.split(',').includes(k)); await Promise.all([0, 1].map(async (k) => { for (let i = k; i < L.length; i += 2) await one(L[i]) }))
}
