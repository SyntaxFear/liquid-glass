module.exports = async ({ open, ok, settle }) => {
  for (const [W, nogl, theme] of [[390, true, 'light'], [1200, true, 'light'], [390, false, 'dark']]) {
    const p = await open('filt/Admin', { nogl, theme, width: W, height: 860, touch: W < 500, wait: 1200 })
    const bars = () => p.evaluate(() => { const s = [...document.querySelectorAll('svg')].find((e) => e.getBoundingClientRect().height > 400) ?? document.querySelector('svg'); return s ? [...s.querySelectorAll('rect')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 8 && r.height > 6 && r.height < 30).map((r) => `${Math.round(r.x)},${Math.round(r.y)}`).join(' ') : 'none' })
    const first = await bars(); const f = p.getByRole('textbox', { name: 'Find a boat' })
    const same = async (n, ms) => { for (const t of [600, 1200, 3000]) { await settle(p, t); const b = await bars(); if (b === first) return ok(`${W} ${nogl} ${n} whole after`, true, t); if (t === 3000) ok(`${W} ${nogl} ${n}`, false, '\nwas ' + first + '\nis  ' + b) } }
    await f.fill('truck'); await settle(p, 900); await f.fill(''); await same('truck, cleared')
    await f.fill('truck'); await settle(p, 700); await f.fill('zzz'); await settle(p, 500); await f.fill(''); await same('truck, zzz, cleared'); await p.screenshot({ path: `${__dirname}/f${W}${nogl ? '' : 'gl'}.png` })
    await f.fill('zzz'); await settle(p, 300); await f.fill('truck'); await settle(p, 200); await f.fill(''); await same('quick'); await p.done()
  }
}
